<?php

namespace App\Http\Controllers;

use App\Models\SodaEntry;
use Illuminate\Http\Request;

class SodaEntryController extends Controller
{
    // GET ALL ENTRIES
    public function index()
    {
        $entries = SodaEntry::latest()->get();

        return response()->json([
            'status' => true,
            'data' => $entries
        ]);
    }

    // STORE ENTRY
    public function store(Request $request)
    {
        $request->validate([
            'date' => 'required',
            'party_name' => 'required',
            'item_name' => 'required',
            'quantity' => 'required|numeric',
            'rate' => 'required|numeric',
            'mode' => 'required',
        ]);

        $total = $request->quantity * $request->rate;

        $entry = SodaEntry::create([
            'ref_no' => 'SD-' . rand(100,999),

            'date' => $request->date,

            'party_name' => $request->party_name,

            'item_name' => $request->item_name,

            'quantity' => $request->quantity,

            'rate' => $request->rate,

            'total' => $total,

            'mode' => $request->mode,

            'reference' => $request->reference,
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Soda Entry Saved Successfully',
            'data' => $entry
        ]);
    }
}