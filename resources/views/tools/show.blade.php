@extends('layouts.tools')

@section('title', $tool['title'])
@section('description', $tool['description'])
@section('keywords', $tool['keywords'])
@section('canonical', route('tools.show', $tool['slug']))
@section('og_image', url(file_exists(public_path('og/tools/'.$tool['slug'].'.jpg')) ? '/og/tools/'.$tool['slug'].'.jpg' : '/og/tools.jpg'))

@push('jsonld')
@php
  $url = route('tools.show', $tool['slug']);
  $ld = [
    '@context' => 'https://schema.org',
    '@graph' => [
      [
        '@type' => 'WebApplication',
        '@id' => $url.'#app',
        'name' => $tool['name'],
        'url' => $url,
        'description' => $tool['description'],
        'applicationCategory' => $tool['category'] === 'developer' ? 'DeveloperApplication' : 'UtilitiesApplication',
        'operatingSystem' => 'Any',
        'browserRequirements' => 'Requires JavaScript',
        'isAccessibleForFree' => true,
        'offers' => ['@type' => 'Offer', 'price' => '0', 'priceCurrency' => 'USD'],
        'author' => ['@type' => 'Person', 'name' => 'Md Abdul Awal', 'url' => 'https://awal.bro.bd/'],
      ],
      [
        '@type' => 'FAQPage',
        'mainEntity' => collect($tool['faqs'])->map(fn ($f) => [
          '@type' => 'Question',
          'name' => $f[0],
          'acceptedAnswer' => ['@type' => 'Answer', 'text' => $f[1]],
        ])->all(),
      ],
      [
        '@type' => 'BreadcrumbList',
        'itemListElement' => [
          ['@type' => 'ListItem', 'position' => 1, 'name' => 'Home', 'item' => url('/').'/'],
          ['@type' => 'ListItem', 'position' => 2, 'name' => 'Tools', 'item' => route('tools.index')],
          ['@type' => 'ListItem', 'position' => 3, 'name' => $tool['name'], 'item' => $url],
        ],
      ],
    ],
  ];
@endphp
<script type="application/ld+json">{!! json_encode($ld, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) !!}</script>
@endpush

@section('content')
  <section class="t-hero t-hero-tool" style="--c1:{{ $tool['accent'][0] }};--c2:{{ $tool['accent'][1] }}">
    <nav class="t-crumbs" aria-label="Breadcrumb"><a href="{{ route('home') }}">Home</a><span>/</span><a href="{{ route('tools.index') }}">Tools</a><span>/</span><b>{{ $tool['name'] }}</b></nav>
    <span class="t-kicker"><i></i>{{ strtoupper($categories[$tool['category']]) }} · FREE · PRIVATE</span>
    <h1>{{ $tool['name'] }}</h1>
    <p>{{ $tool['short'] }}</p>
  </section>

  <section class="t-app" id="app" style="--c1:{{ $tool['accent'][0] }};--c2:{{ $tool['accent'][1] }}">
    @include('tools.partials.'.($tool['partial'] ?? $tool['slug']))
  </section>

  <section class="t-info">
    <div class="t-howto">
      <h2>How to use</h2>
      <ol>
        @foreach ($tool['steps'] as $step)
          <li>{{ $step }}</li>
        @endforeach
      </ol>
    </div>
    <div class="t-faq">
      <h2>FAQ</h2>
      @foreach ($tool['faqs'] as [$q, $a])
        <details @if ($loop->first) open @endif>
          <summary>{{ $q }}</summary>
          <p>{{ $a }}</p>
        </details>
      @endforeach
    </div>
  </section>

  <section class="t-related">
    <h2>More free tools</h2>
    <div class="t-grid">
      @foreach ($related as $item)
        <a class="t-card" href="{{ route('tools.show', $item['slug']) }}" style="--c1:{{ $item['accent'][0] }};--c2:{{ $item['accent'][1] }}">
          <span class="t-glyph" aria-hidden="true">{{ $item['glyph'] }}</span>
          <span class="t-cat">{{ $categories[$item['category']] }}</span>
          <h3>{{ $item['name'] }}</h3>
          <p>{{ $item['short'] }}</p>
          <span class="t-open">Open tool <b>↗</b></span>
        </a>
      @endforeach
    </div>
  </section>
@endsection

@push('scripts')
@foreach ($tool['vendor'] ?? [] as $src)
<script src="{{ $src }}"></script>
@endforeach
<script @if (! empty($tool['module'])) type="module" @endif src="/js/tools/{{ $tool['script'] ?? $tool['slug'] }}.js?v={{ config('tools.version') }}"></script>
@endpush
