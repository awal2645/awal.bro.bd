<?php

namespace Tests\Feature;

use Tests\TestCase;

class SeoTest extends TestCase
{
    public function test_every_tool_has_its_own_share_image(): void
    {
        foreach (array_keys(config('tools.items')) as $slug) {
            $this->assertFileExists(public_path("og/tools/{$slug}.jpg"), "Run `php artisan og:generate` for {$slug}");

            $this->get("/tools/{$slug}")
                ->assertOk()
                ->assertSee('<meta property="og:image" content="'.url("/og/tools/{$slug}.jpg").'" />', false)
                ->assertSee('<meta property="og:image:width" content="1200" />', false)
                ->assertSee('<link rel="canonical" href="'.url("/tools/{$slug}").'" />', false);
        }
    }

    public function test_index_and_home_use_wide_share_images(): void
    {
        $this->get('/tools')->assertSee('<meta property="og:image" content="'.url('/og/tools.jpg').'" />', false);
        $this->get('/')->assertSee('<meta property="og:image" content="https://awal.bro.bd/og/home.jpg" />', false);

        foreach (['og/home.jpg', 'og/tools.jpg'] as $file) {
            [$w, $h] = getimagesize(public_path($file));
            $this->assertSame([1200, 630], [$w, $h]);
        }
    }

    public function test_site_verification_tags_render_only_when_configured(): void
    {
        $this->get('/tools')->assertDontSee('google-site-verification', false);

        config(['services.google.site_verification' => 'abc123']);
        $this->get('/tools')->assertSee('<meta name="google-site-verification" content="abc123" />', false);
    }

    public function test_sitemap_lists_every_page_with_image(): void
    {
        $xml = $this->get('/sitemap.xml')->assertOk()->getContent();

        $this->assertNotFalse(simplexml_load_string($xml));
        $this->assertSame(count(config('tools.items')) + 2, substr_count($xml, '<loc>'));
        $this->assertSame(count(config('tools.items')) + 2, substr_count($xml, '<image:loc>'));
    }
}
