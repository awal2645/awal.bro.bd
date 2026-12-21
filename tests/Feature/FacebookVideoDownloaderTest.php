<?php

namespace Tests\Feature;

use App\Services\FacebookVideoExtractor;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class FacebookVideoDownloaderTest extends TestCase
{
    private function page(array $videos, string $ogTitle = '9.9K views · 339 reactions | Funny clip | Some Page'): string
    {
        $nodes = array_map(fn ($v) => ['node' => ['short_form_video_context' => ['playback_video' => [
            'id' => $v,
            'playable_duration_in_ms' => 14500,
            'preferred_thumbnail' => ['image' => ['uri' => "https://scontent.fbcdn.net/thumb-$v.jpg"]],
            'videoDeliveryLegacyFields' => [
                'id' => $v,
                'browser_native_hd_url' => "https://video.fbcdn.net/hd-$v.mp4?oh=1&oe=2",
                'browser_native_sd_url' => "https://video.fbcdn.net/sd-$v.mp4?oh=1&oe=2",
            ],
        ]]]], $videos);

        return '<html><head><meta property="og:title" content="'.htmlspecialchars($ogTitle).'" /></head><body>'
            .'<script type="application/json" data-sjs>'.json_encode(['require' => [['x', $nodes]]]).'</script>'
            .'</body></html>';
    }

    public function test_url_normalisation_only_accepts_facebook_hosts(): void
    {
        $this->assertSame('https://www.facebook.com/reel/123456789', FacebookVideoExtractor::normalizeUrl(' www.facebook.com/reel/123456789 '));
        $this->assertSame('https://fb.watch/abcDEF/', FacebookVideoExtractor::normalizeUrl('http://fb.watch/abcDEF/'));
        $this->assertNotNull(FacebookVideoExtractor::normalizeUrl('https://web.facebook.com/share/v/1AbC/'));
        $this->assertNull(FacebookVideoExtractor::normalizeUrl('https://facebook.com.evil.io/reel/1'));
        $this->assertNull(FacebookVideoExtractor::normalizeUrl('https://notfacebook.com/reel/1'));
        $this->assertNull(FacebookVideoExtractor::normalizeUrl('https://127.0.0.1/reel/1'));
    }

    public function test_video_id_is_read_from_common_url_shapes(): void
    {
        $this->assertSame('1195289147628387', FacebookVideoExtractor::videoIdFromUrl('https://www.facebook.com/reel/1195289147628387'));
        $this->assertSame('1491046195556859', FacebookVideoExtractor::videoIdFromUrl('https://www.facebook.com/watch/?v=1491046195556859'));
        $this->assertSame('1491046195556859', FacebookVideoExtractor::videoIdFromUrl('https://www.facebook.com/page/videos/1491046195556859/'));
        $this->assertSame('10153870694020942', FacebookVideoExtractor::videoIdFromUrl('https://www.facebook.com/x/videos/vb.22819070941/10153870694020942/?type=2'));
    }

    public function test_parser_picks_the_requested_video_when_page_has_several(): void
    {
        $r = (new FacebookVideoExtractor)->parse($this->page(['111111111', '222222222', '333333333']), '222222222');

        $this->assertSame('222222222', $r['id']);
        $this->assertSame('https://video.fbcdn.net/hd-222222222.mp4?oh=1&oe=2', $r['hd']);
        $this->assertSame('https://video.fbcdn.net/sd-222222222.mp4?oh=1&oe=2', $r['sd']);
        $this->assertSame('https://scontent.fbcdn.net/thumb-222222222.jpg', $r['thumbnail']);
        $this->assertSame(15, $r['duration']);
        $this->assertSame('Funny clip | Some Page', $r['title']);
    }

    public function test_endpoint_returns_download_links(): void
    {
        Cache::flush();
        Http::fake(['www.facebook.com/*' => Http::response($this->page(['555555555', '666666666']))]);

        $this->postJson('/tools/facebook-video-downloader/fetch', ['url' => 'https://www.facebook.com/reel/666666666'])
            ->assertOk()
            ->assertJsonPath('id', '666666666')
            ->assertJsonPath('formats.0.quality', 'HD')
            ->assertJsonPath('formats.0.download', 'https://video.fbcdn.net/hd-666666666.mp4?oh=1&oe=2&dl=1')
            ->assertJsonPath('formats.1.quality', 'SD');
    }

    public function test_endpoint_explains_when_no_public_video_is_found(): void
    {
        Cache::flush();
        Http::fake(['*' => Http::response('<html><title>Log in to Facebook</title></html>')]);

        $this->postJson('/tools/facebook-video-downloader/fetch', ['url' => 'https://www.facebook.com/reel/777777777'])
            ->assertNotFound()
            ->assertJsonPath('message', fn ($m) => str_contains($m, 'No public video'));
    }

    public function test_endpoint_rejects_non_facebook_links_without_fetching(): void
    {
        Http::fake();

        $this->postJson('/tools/facebook-video-downloader/fetch', ['url' => 'https://example.com/video.mp4'])->assertStatus(422);
        $this->postJson('/tools/facebook-video-downloader/fetch', [])->assertStatus(422);

        Http::assertNothingSent();
    }

    public function test_endpoint_is_rate_limited(): void
    {
        Cache::flush();
        Http::fake(['*' => Http::response($this->page(['888888888']))]);

        for ($i = 0; $i < 6; $i++) {
            $this->postJson('/tools/facebook-video-downloader/fetch', ['url' => "https://www.facebook.com/reel/88888888$i"]);
        }

        $this->postJson('/tools/facebook-video-downloader/fetch', ['url' => 'https://www.facebook.com/reel/888888888'])->assertStatus(429);
    }

    public function test_tool_page_renders(): void
    {
        $this->get('/tools/facebook-video-downloader')
            ->assertOk()
            ->assertSee('Facebook Video Downloader')
            ->assertSee('csrf-token', false)
            ->assertSee('/tools/facebook-video-downloader/fetch', false);
    }
}
