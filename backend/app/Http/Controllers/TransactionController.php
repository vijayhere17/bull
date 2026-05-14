<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use Illuminate\Http\Request;

class TransactionController extends Controller
{
    // ALL TRANSACTIONS
    public function index()
    {
        $transactions = Transaction::latest()->get();

        return response()->json([
            'status' => true,
            'data' => $transactions
        ]);
    }

    // RECEIPTS ONLY
    public function receipts()
    {
        $transactions = Transaction::where('type', 'receipt')
            ->latest()
            ->get();

        return response()->json([
            'status' => true,
            'data' => $transactions
        ]);
    }

    // PAYMENTS ONLY
    public function payments()
    {
        $transactions = Transaction::where('type', 'payment')
            ->latest()
            ->get();

        return response()->json([
            'status' => true,
            'data' => $transactions
        ]);
    }

    // STORE TRANSACTION
    public function store(Request $request)
    {
        $request->validate([
            'date' => 'required',
            'party_name' => 'required',
            'type' => 'required',
            'mode' => 'required',
            'amount' => 'required|numeric',
        ]);

        $transaction = Transaction::create([
            'ref_no' => 'TXN-' . rand(1000,9999),

            'date' => $request->date,

            'party_name' => $request->party_name,

            'type' => $request->type,

            'mode' => $request->mode,

            'amount' => $request->amount,

            'remarks' => $request->remarks,
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Transaction Saved Successfully',
            'data' => $transaction
        ]);
    }
}