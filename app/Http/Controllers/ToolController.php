<?php

namespace App\Http\Controllers;

use Illuminate\Http\Response;
use Illuminate\View\View;

class ToolController extends Controller
{
    public function index(): View
    {
        return view('tools.index', [
            'tools' => config('tools.items'),
            'categories' => config('tools.categories'),
        ]);
    }

    public function show(string $slug): View
    {
        $tools = config('tools.items');
        abort_unless(isset($tools[$slug]), 404);

        $tool = $tools[$slug] + ['slug' => $slug];

        $related = collect($tools)
            ->except($slug)
            ->sortByDesc(fn ($t) => $t['category'] === $tool['category'])
            ->take(3)
            ->map(fn ($t, $s) => $t + ['slug' => $s]);

        return view('tools.show', [
            'tool' => $tool,
            'related' => $related,
            'categories' => config('tools.categories'),
        ]);
    }

    public function sitemap(): Response
    {
        return response()
            ->view('sitemap', [
                'tools' => config('tools.items'),
                'updated' => config('tools.updated'),
            ])
            ->header('Content-Type', 'application/xml');
    }
}
