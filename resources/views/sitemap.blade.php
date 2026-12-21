{!! '<'.'?xml version="1.0" encoding="UTF-8"?'.'>' !!}
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>{{ url('/') }}/</loc>
    <lastmod>{{ $updated }}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
    <image:image><image:loc>{{ url('/og/home.jpg') }}</image:loc></image:image>
  </url>
  <url>
    <loc>{{ route('tools.index') }}</loc>
    <lastmod>{{ $updated }}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <image:image><image:loc>{{ url('/og/tools.jpg') }}</image:loc></image:image>
  </url>
@foreach ($tools as $slug => $tool)
  <url>
    <loc>{{ route('tools.show', $slug) }}</loc>
    <lastmod>{{ $updated }}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
@if (file_exists(public_path("og/tools/{$slug}.jpg")))
    <image:image><image:loc>{{ url("/og/tools/{$slug}.jpg") }}</image:loc></image:image>
@endif
  </url>
@endforeach
</urlset>
