<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class DashboardController extends Controller
{
     public function index()
    {
        Log::info('Dashboard index accessed');
        return response()->json(['message' => 'Dashboard index']);
    }
}
