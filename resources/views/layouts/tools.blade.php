<!doctype html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <script>document.documentElement.dataset.theme = localStorage.getItem('awal-theme') || 'dark';</script>
  <title>@yield('title') | Awal Tools</title>
  <meta name="description" content="@yield('description')" />
  <meta name="keywords" content="@yield('keywords')" />
  <meta name="author" content="Md Abdul Awal" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <meta name="theme-color" content="#05060a" />
  <meta name="csrf-token" content="{{ csrf_token() }}" />
  @include('partials.site-verification')
  <link rel="canonical" href="@yield('canonical')" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

  @php($ogImage = trim($__env->yieldContent('og_image')) ?: url('/og/tools.jpg'))
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:site_name" content="Awal Tools" />
  <meta property="og:title" content="@yield('title')" />
  <meta property="og:description" content="@yield('description')" />
  <meta property="og:url" content="@yield('canonical')" />
  <meta property="og:image" content="{{ $ogImage }}" />
  <meta property="og:image:secure_url" content="{{ $ogImage }}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="@yield('title')" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="@yield('title')" />
  <meta name="twitter:description" content="@yield('description')" />
  <meta name="twitter:image" content="{{ $ogImage }}" />
  <meta name="twitter:image:alt" content="@yield('title')" />

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Hind+Siliguri:wght@400;600&family=Inter+Tight:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/tools.css?v={{ config('tools.version') }}" />
  @stack('jsonld')
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="t-glow" aria-hidden="true"></div>

  <header class="t-top">
    <a class="t-brand" href="{{ route('home') }}" aria-label="Awal — home">AWAL<span>.</span></a>
    <nav class="t-nav" aria-label="Primary">
      <a href="{{ route('home') }}#work">Work</a>
      <a href="{{ route('tools.index') }}" @class(['is-active' => request()->routeIs('tools.*')])>Tools</a>
      <a href="{{ route('home') }}#about">About</a>
      <a href="{{ route('home') }}#contact">Contact</a>
    </nav>
    <div class="t-actions">
      <button class="t-theme" id="themeToggle" type="button" aria-label="Toggle light and dark mode"><span></span></button>
      <a class="t-cta" href="mailto:hello@awal.bro.bd">Hire me <b>↗</b></a>
    </div>
  </header>

  <main id="main">
    @yield('content')

    <section class="t-hire">
      <div>
        <span class="t-kicker">NEED SOMETHING CUSTOM?</span>
        <h2>I build tools, dashboards and full web apps.</h2>
        <p>Laravel, React, Next.js and Linux — from idea to production. Tell me what you need and I’ll help you ship it.</p>
      </div>
      <div class="t-hire-actions">
        <a class="t-btn" href="mailto:hello@awal.bro.bd">Start a project ↗</a>
        <a class="t-btn ghost" href="{{ route('home') }}#work">See my work</a>
      </div>
    </section>
  </main>

  <footer class="t-foot">
    <span>© {{ date('Y') }} MD ABDUL AWAL</span>
    <nav aria-label="Footer">
      <a href="{{ route('tools.index') }}">All tools</a>
      <a href="https://github.com/awal2645" target="_blank" rel="me noopener noreferrer">GitHub ↗</a>
      <a href="https://www.linkedin.com/in/awal2645/" target="_blank" rel="me noopener noreferrer">LinkedIn ↗</a>
      <a href="https://www.fiverr.com/codelover2645" target="_blank" rel="me noopener noreferrer">Fiverr ↗</a>
    </nav>
  </footer>

  <div class="t-toast" id="toast" role="status" aria-live="polite"></div>
  <script src="/js/tools/common.js?v={{ config('tools.version') }}"></script>
  @stack('scripts')
</body>
</html>
