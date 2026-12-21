<?php

namespace App\Services;

use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;
use Psr\Http\Message\RequestInterface;
use Psr\Http\Message\UriInterface;
use RuntimeException;

class FacebookVideoExtractor
{
    private const USER_AGENT = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

    /** Keys that hold progressive (video + audio) MP4 links, best first. */
    private const HD_KEYS = ['browser_native_hd_url', 'playable_url_quality_hd', 'hd_src'];

    private const SD_KEYS = ['browser_native_sd_url', 'playable_url', 'sd_src'];

    /**
     * Normalise user input into an https Facebook URL, or null if it isn't one.
     */
    public static function normalizeUrl(string $input): ?string
    {
        $url = trim($input);
        if ($url === '') {
            return null;
        }
        if (! preg_match('#^https?://#i', $url)) {
            $url = 'https://'.$url;
        }
        $parts = parse_url($url);
        if (! $parts || empty($parts['host']) || ! self::isAllowedHost($parts['host'])) {
            return null;
        }

        return 'https://'.strtolower($parts['host']).($parts['path'] ?? '/').(isset($parts['query']) ? '?'.$parts['query'] : '');
    }

    public static function isAllowedHost(string $host): bool
    {
        $host = strtolower(rtrim($host, '.'));

        return (bool) preg_match('/(^|\.)(facebook\.com|fb\.watch|fb\.com)$/', $host);
    }

    public static function videoIdFromUrl(string $url): ?string
    {
        foreach ([
            '#/(?:videos|reel|reels|watch/live|watch)/(?:[^/?\#]+/)*?(\d{6,})#',
            '#[?&](?:v|video_id)=(\d{6,})#',
            '#/videos/(?:vb\.\d+/)?(\d{6,})#',
        ] as $pattern) {
            if (preg_match($pattern, $url, $m)) {
                return $m[1];
            }
        }

        return null;
    }

    /**
     * @return array{id: ?string, title: ?string, thumbnail: ?string, duration: ?int, hd: ?string, sd: ?string, url: string}
     *
     * @throws RuntimeException with a user-facing message
     */
    public function extract(string $url): array
    {
        $effective = $url;

        try {
            $response = Http::timeout(15)
                ->withHeaders([
                    'User-Agent' => self::USER_AGENT,
                    'Accept' => 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                    'Accept-Language' => 'en-US,en;q=0.9',
                    'Sec-Fetch-Dest' => 'document',
                    'Sec-Fetch-Mode' => 'navigate',
                    'Sec-Fetch-Site' => 'none',
                    'Sec-Fetch-User' => '?1',
                    'Upgrade-Insecure-Requests' => '1',
                ])
                ->withOptions([
                    'allow_redirects' => [
                        'max' => 6,
                        'protocols' => ['https'],
                        'on_redirect' => function (RequestInterface $request, $response, UriInterface $uri) use (&$effective) {
                            // Never let a redirect take the server outside Facebook.
                            if (! self::isAllowedHost($uri->getHost())) {
                                throw new RuntimeException('This link redirects outside Facebook.');
                            }
                            $effective = (string) $uri;
                        },
                    ],
                ])
                ->get($url);
        } catch (ConnectionException) {
            throw new RuntimeException('Facebook did not respond. Please try again in a moment.');
        }

        if (! $response->successful()) {
            throw new RuntimeException('Facebook returned an error ('.$response->status().'). The video may be private or removed.');
        }

        $result = $this->parse($response->body(), self::videoIdFromUrl($effective) ?? self::videoIdFromUrl($url));
        $result['url'] = $effective;

        if (! $result['hd'] && ! $result['sd']) {
            throw new RuntimeException('No public video found at this link. It may be private, removed, age-restricted, or only visible to logged-in users.');
        }

        return $result;
    }

    /**
     * @return array{id: ?string, title: ?string, thumbnail: ?string, duration: ?int, hd: ?string, sd: ?string}
     */
    public function parse(string $html, ?string $videoId): array
    {
        $candidates = [];
        $meta = [];

        preg_match_all('#<script type="application/json"[^>]*>(.*?)</script>#s', $html, $blocks);
        foreach ($blocks[1] as $json) {
            if (! str_contains($json, '_url') && ! str_contains($json, '_src')) {
                continue;
            }
            $data = json_decode($json, true);
            if (is_array($data)) {
                $this->walk($data, $candidates, $meta);
            }
        }

        $pick = null;
        if ($videoId) {
            foreach ($candidates as $c) {
                if ($c['id'] === $videoId) {
                    $pick = $c;
                    break;
                }
            }
        }
        $pick ??= $candidates[0] ?? null;

        // Older / plugin pages embed links outside JSON script blocks.
        if (! $pick) {
            $pick = ['id' => $videoId, 'hd' => $this->regexUrl($html, self::HD_KEYS), 'sd' => $this->regexUrl($html, self::SD_KEYS)];
        }

        $id = $pick['id'] ?? $videoId;
        $info = $id ? ($meta[$id] ?? []) : [];

        return [
            'id' => $id,
            'title' => $this->title($html),
            'thumbnail' => $info['thumbnail'] ?? $this->metaContent($html, 'og:image'),
            'duration' => $info['duration'] ?? null,
            'hd' => $pick['hd'] ?? null,
            'sd' => $pick['sd'] ?? null,
        ];
    }

    private function walk(array $node, array &$candidates, array &$meta): void
    {
        $id = isset($node['id']) && is_string($node['id']) ? $node['id'] : (isset($node['videoId']) && is_string($node['videoId']) ? $node['videoId'] : null);

        $hd = $this->firstUrl($node, self::HD_KEYS);
        $sd = $this->firstUrl($node, self::SD_KEYS);

        // Newer pages: videoDeliveryResponseResult.progressive_urls[{progressive_url, metadata.quality}]
        if (isset($node['progressive_urls']) && is_array($node['progressive_urls'])) {
            foreach ($node['progressive_urls'] as $p) {
                $u = $p['progressive_url'] ?? null;
                if (! is_string($u) || ! str_starts_with($u, 'https://')) {
                    continue;
                }
                if (strtoupper($p['metadata']['quality'] ?? '') === 'HD') {
                    $hd ??= $u;
                } else {
                    $sd ??= $u;
                }
            }
        }

        if (($hd || $sd) && $id) {
            $candidates[] = ['id' => $id, 'hd' => $hd, 'sd' => $sd];
        }

        if ($id && ! isset($meta[$id]['thumbnail'])) {
            $thumb = $node['preferred_thumbnail']['image']['uri'] ?? $node['thumbnailImage']['uri'] ?? null;
            if (is_string($thumb) && str_starts_with($thumb, 'https://')) {
                $meta[$id]['thumbnail'] = $thumb;
            }
        }
        if ($id && ! isset($meta[$id]['duration'])) {
            if (isset($node['playable_duration_in_ms']) && is_numeric($node['playable_duration_in_ms'])) {
                $meta[$id]['duration'] = (int) round($node['playable_duration_in_ms'] / 1000);
            } elseif (isset($node['length_in_second']) && is_numeric($node['length_in_second'])) {
                $meta[$id]['duration'] = (int) round($node['length_in_second']);
            }
        }

        foreach ($node as $value) {
            if (is_array($value)) {
                // Link objects often sit one level below the node that carries the id.
                if ($id && ! isset($value['id']) && ! isset($value['videoId']) && ($this->firstUrl($value, self::HD_KEYS) || $this->firstUrl($value, self::SD_KEYS))) {
                    $value['id'] = $id;
                }
                $this->walk($value, $candidates, $meta);
            }
        }
    }

    private function firstUrl(array $node, array $keys): ?string
    {
        foreach ($keys as $key) {
            $u = $node[$key] ?? null;
            if (is_string($u) && str_starts_with($u, 'https://') && ! str_contains($u, '.mpd')) {
                return $u;
            }
        }

        return null;
    }

    private function regexUrl(string $html, array $keys): ?string
    {
        foreach ($keys as $key) {
            if (preg_match('/"?'.preg_quote($key, '/').'"?\s*:\s*"(https:[^"]+)"/', $html, $m)) {
                $u = json_decode('"'.$m[1].'"');
                if (is_string($u) && ! str_contains($u, '.mpd')) {
                    return $u;
                }
            }
        }

        return null;
    }

    private function metaContent(string $html, string $property): ?string
    {
        if (preg_match('/<meta[^>]+property="'.preg_quote($property, '/').'"[^>]+content="([^"]*)"/', $html, $m)) {
            return html_entity_decode($m[1], ENT_QUOTES | ENT_HTML5, 'UTF-8');
        }

        return null;
    }

    private function title(string $html): ?string
    {
        $title = $this->metaContent($html, 'og:title');
        if (! $title) {
            return null;
        }
        // "9.9K views · 339 reactions | Actual caption | Page name"
        $title = preg_replace('/^[^|]*\b(views|plays|reactions|comments|shares)\b[^|]*\|\s*/u', '', $title);
        $title = trim((string) $title);

        return $title === '' || in_array($title, ['Facebook', 'Video', 'Watch'], true) ? null : mb_strimwidth($title, 0, 220, '…');
    }
}
