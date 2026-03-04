<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;

class ProfileController extends Controller
{
    public function show(): JsonResponse
    {
        return response()->json([
            'name' => 'Your Name',
            'headline' => 'Full-Stack Developer',
            'skills' => ['Laravel', 'Next.js', 'Firebase', 'Tailwind CSS']
        ]);
    }
}
