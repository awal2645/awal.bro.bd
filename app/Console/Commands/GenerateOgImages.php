<?php

namespace App\Console\Commands;

use GdImage;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;

class GenerateOgImages extends Command
{
    protected $signature = 'og:generate {--only= : Generate a single tool slug (or "home" / "tools")}';

    protected $description = 'Render 1200×630 Open Graph share images into public/og (commit the output).';

    private const W = 1200;

    private const H = 630;

    private const PAD = 72;

    private string $fonts;

    /** @var array<string, string> */
    private array $glyphFontCache = [];

    public function handle(): int
    {
        if (! function_exists('imagettftext')) {
            $this->error('PHP GD with FreeType is required.');

            return self::FAILURE;
        }

        $this->fonts = resource_path('fonts');
        $out = public_path('og');
        File::ensureDirectoryExists($out.'/tools');

        $only = $this->option('only');
        $categories = config('tools.categories');

        if (! $only || $only === 'home') {
            $this->save($this->homeCard(), $out.'/home.jpg');
            $icon = $this->appleIcon();
            imagepng($icon, public_path('apple-touch-icon.png'), 9);
            $this->line('  apple-touch-icon.png');
        }
        if (! $only || $only === 'tools') {
            $this->save($this->indexCard(config('tools.items'), $categories), $out.'/tools.jpg');
        }
        foreach (config('tools.items') as $slug => $tool) {
            if ($only && $only !== $slug) {
                continue;
            }
            $this->save($this->toolCard($slug, $tool, $categories[$tool['category']] ?? ''), $out."/tools/{$slug}.jpg");
        }

        return self::SUCCESS;
    }

    private function toolCard(string $slug, array $tool, string $category): GdImage
    {
        [$c1, $c2] = array_map(fn ($h) => $this->hex($h), $tool['accent']);
        $im = $this->canvas($c1, $c2);

        $this->brand($im);
        $this->textRight($im, 'FREE ONLINE TOOL', self::W - self::PAD, 92, 15, $this->font('DMMono-Medium'), $this->rgb($im, [156, 163, 167]));

        // Icon tile + category
        $tile = 128;
        $ty = 148;
        $this->roundedGradient($im, self::PAD, $ty, $tile, $tile, 32, $c1, $c2);
        $this->glyph($im, $tool['glyph'], self::PAD + $tile / 2, $ty + $tile / 2, 92, [7, 9, 11], mb_strtoupper(mb_substr($category, 0, 3)));
        $this->text($im, mb_strtoupper($category).' TOOLS', self::PAD + $tile + 30, $ty + 56, 16, $this->font('DMMono-Medium'), $this->rgb($im, $c1));
        $this->text($im, $tool['og_tagline'] ?? 'Runs in your browser · Free forever', self::PAD + $tile + 30, $ty + 94, 17, $this->font('InterTight-Medium'), $this->rgb($im, [156, 163, 167]));

        // Title (drop the Bangla alias in brackets; GD can't shape Bangla conjuncts)
        $name = trim(preg_replace('/\s*\([^)]*\p{Bengali}[^)]*\)/u', '', $tool['name']));
        $maxW = self::W - self::PAD * 2;
        $short = trim(preg_replace('/[\x{0980}-\x{09FF}]+[\x{0980}-\x{09FF}\s,]*/u', '', $tool['short']));
        [, $descLines] = $this->fit($short, $this->font('InterTight-Medium'), $maxW - 60, [24], 2);
        $descLines = array_slice($descLines, 0, 2);

        // Lay the title + description out upwards from the footer so nothing overlaps.
        $top = $ty + $tile + 36;
        $bottom = self::H - self::PAD - 52;
        foreach ([68, 62, 56, 50, 46, 42] as $size) {
            $lines = $this->wrap($name, $this->font('InterTight-ExtraBold'), $size, $maxW);
            $lineH = (int) round($size * 1.06);
            $height = count($lines) * $lineH + 18 + count($descLines) * 34;
            if (count($lines) <= 2 && $bottom - $height >= $top) {
                break;
            }
        }
        $y = $bottom - $height + $size;
        foreach ($lines as $line) {
            $this->text($im, $line, self::PAD - 3, $y, $size, $this->font('InterTight-ExtraBold'), $this->rgb($im, [242, 245, 239]));
            $y += $lineH;
        }
        $y += 18 - $lineH + 34;
        foreach ($descLines as $line) {
            $this->text($im, $line, self::PAD, $y, 24, $this->font('InterTight-Medium'), $this->rgb($im, [170, 176, 180]));
            $y += 34;
        }

        $this->footer($im, 'awal.bro.bd/tools/'.$slug, $c1);

        return $im;
    }

    private function indexCard(array $tools, array $categories): GdImage
    {
        $c1 = $this->hex('#c8ff53');
        $c2 = $this->hex('#53e8ff');
        $im = $this->canvas($this->hex('#9c63ff'), $c2);
        $this->brand($im);
        $this->textRight($im, count($tools).' FREE TOOLS', self::W - self::PAD, 92, 15, $this->font('DMMono-Medium'), $this->rgb($im, [156, 163, 167]));

        $this->text($im, 'Free Online Tools', self::PAD - 4, 250, 84, $this->font('InterTight-ExtraBold'), $this->rgb($im, [242, 245, 239]));
        $this->text($im, 'Bangla, PDF, image, QR, video and developer tools —', self::PAD, 318, 26, $this->font('InterTight-Medium'), $this->rgb($im, [170, 176, 180]));
        $this->text($im, 'fast, private and no sign-up.', self::PAD, 356, 26, $this->font('InterTight-Medium'), $this->rgb($im, [170, 176, 180]));

        $used = array_unique(array_column($tools, 'category'));
        $x = self::PAD;
        $y = 410;
        foreach ($categories as $key => $label) {
            if (! in_array($key, $used, true)) {
                continue;
            }
            $w = $this->width(mb_strtoupper($label), 15, $this->font('DMMono-Medium')) + 36;
            if ($x + $w > self::W - self::PAD) {
                $x = self::PAD;
                $y += 58;
            }
            $this->roundedRect($im, $x, $y, $w, 44, 22, [21, 24, 33], [255, 255, 255, 105]);
            $this->text($im, mb_strtoupper($label), $x + 18, $y + 28, 15, $this->font('DMMono-Medium'), $this->rgb($im, [220, 224, 220]));
            $x += $w + 12;
        }

        $this->footer($im, 'awal.bro.bd/tools', $c1);

        return $im;
    }

    private function homeCard(): GdImage
    {
        $c1 = $this->hex('#c8ff53');
        $im = $this->canvas($this->hex('#9c63ff'), $this->hex('#53e8ff'));

        // Portrait on the right, faded into the background.
        $photo = @imagecreatefrompng(public_path('assets/awal-original.png'));
        if ($photo) {
            $size = self::H;
            $x0 = self::W - $size + 40;
            imagecopyresampled($im, $photo, $x0, 0, 0, 0, $size, $size, imagesx($photo) - 14, imagesy($photo));
            for ($i = 0; $i < 260; $i++) {
                $alpha = (int) round(127 * ($i / 260) ** 0.85);
                imageline($im, $x0 + $i, 0, $x0 + $i, self::H, imagecolorallocatealpha($im, 6, 7, 10, $alpha));
            }
            imagefilledrectangle($im, 0, 0, $x0 - 1, self::H, imagecolorallocate($im, 6, 7, 10));
            $this->glow($im, 160, 80, 520, $this->hex('#9c63ff'), 0.32);
        }

        $this->brand($im);
        $this->text($im, 'MD ABDUL AWAL', self::PAD, 200, 18, $this->font('DMMono-Medium'), $this->rgb($im, $c1));
        $this->text($im, 'Full-Stack', self::PAD - 4, 292, 80, $this->font('InterTight-ExtraBold'), $this->rgb($im, [242, 245, 239]));
        $this->text($im, 'Developer', self::PAD - 4, 380, 80, $this->font('InterTight-ExtraBold'), $this->rgb($im, [242, 245, 239]));
        $this->text($im, 'Laravel · React · Next.js · TypeScript · Linux', self::PAD, 436, 24, $this->font('InterTight-Medium'), $this->rgb($im, [190, 196, 200]));
        $this->text($im, 'Rajshahi, Bangladesh — available for projects', self::PAD, 474, 22, $this->font('InterTight-Medium'), $this->rgb($im, [140, 147, 152]));
        $this->text($im, 'awal.bro.bd', self::PAD, self::H - self::PAD + 6, 20, $this->font('DMMono-Medium'), $this->rgb($im, $c1));
        $this->bar($im, $c1, $this->hex('#53e8ff'));

        return $im;
    }

    private function appleIcon(): GdImage
    {
        $im = imagecreatetruecolor(180, 180);
        imagefilledrectangle($im, 0, 0, 180, 180, imagecolorallocate($im, 6, 7, 10));
        $this->glow($im, 150, 20, 150, $this->hex('#9c63ff'), 0.5);
        $f = $this->font('InterTight-ExtraBold');
        $w = $this->width('A', 104, $f) + $this->width('.', 104, $f);
        $x = (180 - $w) / 2;
        $this->text($im, 'A', $x, 128, 104, $f, $this->rgb($im, [242, 245, 239]));
        $this->text($im, '.', $x + $this->width('A', 104, $f), 128, 104, $f, $this->rgb($im, $this->hex('#c8ff53')));

        return $im;
    }

    // ---- building blocks ---------------------------------------------------

    private function canvas(array $c1, array $c2): GdImage
    {
        $im = imagecreatetruecolor(self::W, self::H);
        imagealphablending($im, true);
        imagefilledrectangle($im, 0, 0, self::W, self::H, imagecolorallocate($im, 6, 7, 10));

        // Subtle grid
        $grid = imagecolorallocatealpha($im, 255, 255, 255, 121);
        for ($x = 0; $x < self::W; $x += 60) {
            imageline($im, $x, 0, $x, self::H, $grid);
        }
        for ($y = 0; $y < self::H; $y += 60) {
            imageline($im, 0, $y, self::W, $y, $grid);
        }

        $this->glow($im, self::W - 120, 40, 560, $c1, 0.42);
        $this->glow($im, self::W - 420, self::H + 60, 520, $c2, 0.26);

        return $im;
    }

    private function brand(GdImage $im): void
    {
        $f = $this->font('InterTight-ExtraBold');
        $this->text($im, 'AWAL', self::PAD, 100, 32, $f, $this->rgb($im, [242, 245, 239]));
        $this->text($im, '.', self::PAD + $this->width('AWAL', 32, $f) + 1, 100, 32, $f, $this->rgb($im, $this->hex('#c8ff53')));
    }

    private function footer(GdImage $im, string $url, array $accent): void
    {
        $y = self::H - self::PAD + 6;
        $this->text($im, $url, self::PAD, $y, 19, $this->font('DMMono-Medium'), $this->rgb($im, $accent));
        $this->textRight($im, 'FREE · PRIVATE · NO SIGN-UP', self::W - self::PAD, $y, 15, $this->font('DMMono-Medium'), $this->rgb($im, [156, 163, 167]));
        $this->bar($im, $accent, $this->hex('#53e8ff'));
    }

    private function bar(GdImage $im, array $c1, array $c2): void
    {
        for ($x = 0; $x < self::W; $x++) {
            $c = $this->mix($c1, $c2, $x / self::W);
            imageline($im, $x, self::H - 8, $x, self::H, imagecolorallocate($im, ...$c));
        }
    }

    private function glow(GdImage $im, int $cx, int $cy, int $r, array $rgb, float $strength): void
    {
        $rings = 70;
        // Each ring adds a little opacity; overlapping rings build a soft radial falloff.
        $alpha = max(1, min(126, (int) round(127 - 127 * (1 - (1 - $strength) ** (1 / $rings)))));
        $col = imagecolorallocatealpha($im, $rgb[0], $rgb[1], $rgb[2], $alpha);
        for ($i = $rings; $i > 0; $i--) {
            $d = (int) round(2 * $r * $i / $rings);
            imagefilledellipse($im, $cx, $cy, $d, $d, $col);
        }
    }

    private function roundedGradient(GdImage $im, int $x, int $y, int $w, int $h, int $r, array $c1, array $c2): void
    {
        for ($j = 0; $j < $h; $j++) {
            for ($i = 0; $i < $w; $i++) {
                $cov = $this->cornerCoverage($i, $j, $w, $h, $r);
                if ($cov <= 0) {
                    continue;
                }
                $c = $this->mix($c1, $c2, ($i + $j) / ($w + $h));
                imagesetpixel($im, $x + $i, $y + $j, imagecolorallocatealpha($im, $c[0], $c[1], $c[2], (int) round(127 * (1 - $cov))));
            }
        }
    }

    private function roundedRect(GdImage $im, int $x, int $y, int $w, int $h, int $r, array $fill, array $border): void
    {
        for ($j = 0; $j < $h; $j++) {
            for ($i = 0; $i < $w; $i++) {
                $cov = $this->cornerCoverage($i, $j, $w, $h, $r);
                if ($cov <= 0) {
                    continue;
                }
                $inner = $this->cornerCoverage($i - 1, $j - 1, $w - 2, $h - 2, $r - 1);
                $isBorder = $i === 0 || $j === 0 || $i === $w - 1 || $j === $h - 1 || $inner < 1;
                $c = $isBorder ? $border : $fill;
                $a = $isBorder ? ($border[3] ?? 0) : 0;
                imagesetpixel($im, $x + $i, $y + $j, imagecolorallocatealpha($im, $c[0], $c[1], $c[2], (int) round(127 - (127 - $a) * $cov)));
            }
        }
    }

    /** Anti-aliased coverage (0..1) of pixel (i, j) inside a w×h rounded rectangle. */
    private function cornerCoverage(int $i, int $j, int $w, int $h, int $r): float
    {
        if ($i < 0 || $j < 0 || $i >= $w || $j >= $h) {
            return 0;
        }
        $cx = $i < $r ? $r : ($i >= $w - $r ? $w - $r - 1 : null);
        $cy = $j < $r ? $r : ($j >= $h - $r ? $h - $r - 1 : null);
        if ($cx === null || $cy === null) {
            return 1;
        }
        $d = sqrt(($i - $cx) ** 2 + ($j - $cy) ** 2);

        return max(0, min(1, $r - $d + 0.5));
    }

    /** Draw an icon glyph, picking a font that actually contains each character. */
    private function glyph(GdImage $im, string $glyph, int $cx, int $cy, int $maxW, array $rgb, string $fallback): void
    {
        $chars = mb_str_split($glyph);
        $fonts = array_map(fn ($ch) => $this->fontFor($ch), $chars);
        if (in_array(null, $fonts, true)) {
            $chars = mb_str_split($fallback);
            $fonts = array_fill(0, count($chars), $this->font('InterTight-ExtraBold'));
        }

        $size = 50;
        do {
            $widths = array_map(fn ($ch, $f) => $this->width($ch, $size, $f), $chars, $fonts);
            $total = array_sum($widths);
        } while ($total > $maxW && ($size -= 2) > 20);

        $x = $cx - $total / 2;
        $color = $this->rgb($im, $rgb);
        foreach ($chars as $k => $ch) {
            $box = imagettfbbox($size * 0.75, 0, $fonts[$k], $ch);
            $h = $box[1] - $box[7];
            imagettftext($im, $size * 0.75, 0, (int) round($x - $box[0]), (int) round($cy + $h / 2 - $box[1]), $color, $fonts[$k], $ch);
            $x += $widths[$k];
        }
    }

    private function fontFor(string $ch): ?string
    {
        if (isset($this->glyphFontCache[$ch])) {
            return $this->glyphFontCache[$ch] ?: null;
        }
        if (trim($ch) === '') {
            return $this->font('InterTight-ExtraBold');
        }
        $order = preg_match('/\p{Bengali}/u', $ch)
            ? ['HindSiliguri-SemiBold']
            : ['InterTight-ExtraBold', 'NotoSansMath-Regular', 'NotoSansSymbols2-Regular'];
        foreach ($order as $name) {
            if ($this->hasGlyph($this->font($name), $ch)) {
                return $this->glyphFontCache[$ch] = $this->font($name);
            }
        }
        $this->glyphFontCache[$ch] = '';

        return null;
    }

    /** A missing glyph renders as the font's .notdef box; compare against a code point no font has. */
    private function hasGlyph(string $font, string $ch): bool
    {
        $render = function (string $s) use ($font) {
            $im = imagecreatetruecolor(80, 80);
            imagefilledrectangle($im, 0, 0, 80, 80, imagecolorallocate($im, 0, 0, 0));
            imagettftext($im, 36, 0, 10, 60, imagecolorallocate($im, 255, 255, 255), $font, $s);
            ob_start();
            imagepng($im);

            return md5((string) ob_get_clean());
        };

        $glyph = $render($ch);

        // U+0378 is unassigned in Unicode, so every font draws it as .notdef.
        return $glyph !== $render("\u{0378}") && $glyph !== $render(' ');
    }

    /** @return array{int, string[]} font size and wrapped lines */
    private function fit(string $text, string $font, int $maxW, array $sizes, int $maxLines): array
    {
        foreach ($sizes as $size) {
            $lines = $this->wrap($text, $font, $size, $maxW);
            if (count($lines) <= $maxLines) {
                return [$size, $lines];
            }
        }
        $size = end($sizes);

        return [$size, $this->wrap($text, $font, $size, $maxW)];
    }

    private function wrap(string $text, string $font, int $size, int $maxW): array
    {
        $lines = [];
        $line = '';
        foreach (preg_split('/\s+/u', $text) as $word) {
            $try = $line === '' ? $word : "$line $word";
            if ($line !== '' && $this->width($try, $size, $font) > $maxW) {
                $lines[] = $line;
                $line = $word;
            } else {
                $line = $try;
            }
        }
        if ($line !== '') {
            $lines[] = $line;
        }

        return $lines;
    }

    // GD sizes are points at 96 dpi; the helpers below take pixel sizes.
    private function text(GdImage $im, string $s, float $x, float $y, int $px, string $font, int $color): void
    {
        imagettftext($im, $px * 0.75, 0, (int) round($x), (int) round($y), $color, $font, $s);
    }

    private function textRight(GdImage $im, string $s, float $right, float $y, int $px, string $font, int $color): void
    {
        $this->text($im, $s, $right - $this->width($s, $px, $font), $y, $px, $font, $color);
    }

    private function width(string $s, int $px, string $font): float
    {
        $b = imagettfbbox($px * 0.75, 0, $font, $s);

        return $b[2] - $b[0];
    }

    private function font(string $name): string
    {
        return $this->fonts.'/'.$name.'.ttf';
    }

    private function rgb(GdImage $im, array $c): int
    {
        return imagecolorallocate($im, $c[0], $c[1], $c[2]);
    }

    private function hex(string $hex): array
    {
        $hex = ltrim($hex, '#');

        return [hexdec(substr($hex, 0, 2)), hexdec(substr($hex, 2, 2)), hexdec(substr($hex, 4, 2))];
    }

    private function mix(array $a, array $b, float $t): array
    {
        return [(int) round($a[0] + ($b[0] - $a[0]) * $t), (int) round($a[1] + ($b[1] - $a[1]) * $t), (int) round($a[2] + ($b[2] - $a[2]) * $t)];
    }

    private function save(GdImage $im, string $path): void
    {
        imageinterlace($im, true);
        imagejpeg($im, $path, 86);
        $this->line(sprintf('  %s  %d KB', str_replace(public_path().'/', '', $path), round(filesize($path) / 1024)));
    }
}
