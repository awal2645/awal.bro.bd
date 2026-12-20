@extends('layouts.tools')

@section('title', 'Free Online Tools for Developers, SEO & Bangla')
@section('description', 'Free, fast and private online tools by Md Abdul Awal: JSON formatter, taka in words (Bangla & English), meta tag generator, password generator, Base64 and word counter. No sign-up, everything runs in your browser.')
@section('keywords', 'free online tools, developer tools, seo tools, bangla tools, taka in words, json formatter, password generator')
@section('canonical', route('tools.index'))

@push('jsonld')
@php
  $ld = [
    '@context' => 'https://schema.org',
    '@graph' => [
      [
        '@type' => 'CollectionPage',
        '@id' => route('tools.index').'#page',
        'url' => route('tools.index'),
        'name' => 'Free Online Tools by Md Abdul Awal',
        'description' => 'Free developer, SEO, writing and Bangla tools that run in your browser.',
        'isPartOf' => ['@id' => 'https://awal.bro.bd/#website'],
        'author' => ['@type' => 'Person', 'name' => 'Md Abdul Awal', 'url' => 'https://awal.bro.bd/'],
      ],
      [
        '@type' => 'ItemList',
        'itemListElement' => collect($tools)->keys()->values()->map(fn ($slug, $i) => [
          '@type' => 'ListItem',
          'position' => $i + 1,
          'url' => route('tools.show', $slug),
          'name' => $tools[$slug]['name'],
        ])->all(),
      ],
      [
        '@type' => 'BreadcrumbList',
        'itemListElement' => [
          ['@type' => 'ListItem', 'position' => 1, 'name' => 'Home', 'item' => url('/').'/'],
          ['@type' => 'ListItem', 'position' => 2, 'name' => 'Tools', 'item' => route('tools.index')],
        ],
      ],
    ],
  ];
@endphp
<script type="application/ld+json">{!! json_encode($ld, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) !!}</script>
@endpush

@section('content')
  <section class="t-hero">
    <nav class="t-crumbs" aria-label="Breadcrumb"><a href="{{ route('home') }}">Home</a><span>/</span><b>Tools</b></nav>
    <span class="t-kicker"><i></i>{{ count($tools) }} FREE TOOLS · NO SIGN-UP · RUNS IN YOUR BROWSER</span>
    <h1>Small tools.<br><em>Seriously useful.</em></h1>
    <p>Fast, private utilities I use in real projects — for developers, SEO and Bangla content. Nothing you type is uploaded.</p>
  </section>

  <section class="t-catalog" aria-label="All tools">
    <div class="t-bar">
      <div class="t-filters" role="group" aria-label="Filter by category">
        <button class="t-chip is-active" type="button" data-cat="all">All</button>
        @foreach ($categories as $key => $label)
          @if (collect($tools)->contains('category', $key))
            <button class="t-chip" type="button" data-cat="{{ $key }}">{{ $label }}</button>
          @endif
        @endforeach
      </div>
      <label class="t-search"><span class="sr-only">Search tools</span><input id="toolSearch" type="search" placeholder="Search tools…" autocomplete="off"></label>
    </div>

    <div class="t-grid" id="toolGrid">
      @foreach ($tools as $slug => $tool)
        <a class="t-card" href="{{ route('tools.show', $slug) }}" data-cat="{{ $tool['category'] }}" data-search="{{ strtolower($tool['name'].' '.$tool['short'].' '.$tool['keywords']) }}" style="--c1:{{ $tool['accent'][0] }};--c2:{{ $tool['accent'][1] }}">
          <span class="t-glyph" aria-hidden="true">{{ $tool['glyph'] }}</span>
          <span class="t-cat">{{ $categories[$tool['category']] }}</span>
          <h2>{{ $tool['name'] }}</h2>
          <p>{{ $tool['short'] }}</p>
          <span class="t-open">Open tool <b>↗</b></span>
        </a>
      @endforeach
    </div>
    <p class="t-empty" id="toolEmpty" hidden>No tools match that search.</p>
  </section>
@endsection

@push('scripts')
<script src="/js/tools/index.js?v={{ config('tools.version') }}"></script>
@endpush
