<?php

namespace App\Http\Controllers;

use App\Models\Bank;
use Illuminate\Http\Request;

class BankController extends Controller
{
    // GET ALL BANKS
    public function index()
    {
        $banks = Bank::latest()->get();

        return response()->json([
            'status' => true,
            'data' => $banks
        ]);
    }

    // STORE BANK
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'type' => 'required',
        ]);

        $bank = Bank::create([
            'name' => $request->name,
            'type' => $request->type,
            'balance' => $request->balance ?? 0,
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Bank Added Successfully',
            'data' => $bank
        ]);
    }
}