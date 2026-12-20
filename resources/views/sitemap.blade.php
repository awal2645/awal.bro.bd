{!! '<'.'?xml version="1.0" encoding="UTF-8"?'.'>' !!}
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>{{ url('/') }}/</loc>
    <lastmod>{{ $updated }}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>{{ route('tools.index') }}</loc>
    <lastmod>{{ $updated }}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
@foreach ($tools as $slug => $tool)
  <url>
    <loc>{{ route('tools.show', $slug) }}</loc>
    <lastmod>{{ $updated }}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
@endforeach
</urlset>
