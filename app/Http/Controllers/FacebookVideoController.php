<?php

namespace App\Http\Controllers;

use App\Services\FacebookVideoExtractor;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use RuntimeException;

class FacebookVideoController extends Controller
{
    public function __invoke(Request $request, FacebookVideoExtractor $extractor): JsonResponse
    {
        $request->validate(['url' => ['required', 'string', 'max:2048']]);

        $url = FacebookVideoExtractor::normalizeUrl($request->string('url'));
        if (! $url) {
            return response()->json(['message' => 'Please paste a Facebook video, Reel or fb.watch link.'], 422);
        }

        try {
            // fbcdn links stay valid for hours; a short cache spares Facebook repeated requests.
            $video = Cache::remember('fbdl:'.sha1($url), now()->addMinutes(10), fn () => $extractor->extract($url));
        } catch (RuntimeException $e) {
            return response()->json(['message' => $e->getMessage()], 404);
        }

        $formats = [];
        foreach (['hd' => 'HD', 'sd' => 'SD'] as $key => $label) {
            if ($video[$key]) {
                $formats[] = [
                    'quality' => $label,
                    'url' => $video[$key],
                    'download' => $video[$key].(str_contains($video[$key], '?') ? '&' : '?').'dl=1',
                ];
            }
        }

        return response()->json([
            'id' => $video['id'],
            'title' => $video['title'],
            'thumbnail' => $video['thumbnail'],
            'duration' => $video['duration'],
            'formats' => $formats,
        ]);
    }
}
