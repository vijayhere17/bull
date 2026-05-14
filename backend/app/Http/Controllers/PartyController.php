<?php

namespace App\Http\Controllers;

use App\Models\Party;
use Illuminate\Http\Request;

class PartyController extends Controller
{
    // GET ALL PARTIES
    public function index()
    {
        $parties = Party::latest()->get();

        return response()->json([
            'status' => true,
            'data' => $parties
        ]);
    }

    // STORE PARTY
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
        ]);

        $party = Party::create([
            'name' => $request->name,
            'gold_balance' => $request->gold_balance ?? 0,
            'silver_balance' => $request->silver_balance ?? 0,
            'cash_balance' => $request->cash_balance ?? 0,
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Party Added Successfully',
            'data' => $party
        ]);
    }
}