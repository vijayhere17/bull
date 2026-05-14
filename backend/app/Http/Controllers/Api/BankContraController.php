<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\BankContra;
use App\Models\Bank;

class BankContraController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | LIST
    |--------------------------------------------------------------------------
    */
    public function index(Request $request)
    {
        $query = BankContra::with([
            'fromBank',
            'toBank'
        ]);

        // DATE FILTER
        if ($request->date) {

            $query->whereDate('date', $request->date);

        }

        // FROM FILTER
        if ($request->from_id && $request->from_id != 'all') {

            $query->where('from_bank_id', $request->from_id);

        }

        // TO FILTER
        if ($request->to_id && $request->to_id != 'all') {

            $query->where('to_bank_id', $request->to_id);

        }

        $data = $query
            ->latest()
            ->get();

        return response()->json([

            'status' => true,
            'data' => $data,

        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | STORE
    |--------------------------------------------------------------------------
    */
    public function store(Request $request)
    {
        $request->validate([

            'date' => 'required|date',

            'from_bank_id' => 'required|exists:banks,id',

            'to_bank_id' => 'required|exists:banks,id',

            'amount' => 'required|numeric|min:1',

        ]);

        // SAME BANK VALIDATION
        if ($request->from_bank_id == $request->to_bank_id) {

            return response()->json([

                'status' => false,
                'message' => 'From and To bank cannot be same',

            ], 422);
        }

        $contra = BankContra::create([

            'date' => $request->date,

            'from_bank_id' => $request->from_bank_id,

            'to_bank_id' => $request->to_bank_id,

            'amount' => $request->amount,

            'narration' => $request->narration,

        ]);

        return response()->json([

            'status' => true,

            'message' => 'Bank Contra Added Successfully',

            'data' => $contra,

        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | SHOW SINGLE
    |--------------------------------------------------------------------------
    */
    public function show($id)
    {
        $contra = BankContra::with([
            'fromBank',
            'toBank'
        ])->findOrFail($id);

        return response()->json([

            'status' => true,

            'data' => $contra,

        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | UPDATE
    |--------------------------------------------------------------------------
    */
    public function update(Request $request, $id)
    {
        $request->validate([

            'date' => 'required|date',

            'from_bank_id' => 'required|exists:banks,id',

            'to_bank_id' => 'required|exists:banks,id',

            'amount' => 'required|numeric|min:1',

        ]);

        // SAME BANK VALIDATION
        if ($request->from_bank_id == $request->to_bank_id) {

            return response()->json([

                'status' => false,
                'message' => 'From and To bank cannot be same',

            ], 422);
        }

        $contra = BankContra::findOrFail($id);

        $contra->update([

            'date' => $request->date,

            'from_bank_id' => $request->from_bank_id,

            'to_bank_id' => $request->to_bank_id,

            'amount' => $request->amount,

            'narration' => $request->narration,

        ]);

        return response()->json([

            'status' => true,

            'message' => 'Bank Contra Updated Successfully',

            'data' => $contra,

        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | DELETE
    |--------------------------------------------------------------------------
    */
    public function destroy($id)
    {
        $contra = BankContra::findOrFail($id);

        $contra->delete();

        return response()->json([

            'status' => true,

            'message' => 'Bank Contra Deleted Successfully',

        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | BANK BALANCE
    |--------------------------------------------------------------------------
    */
    public function bankBalance($id)
    {
        $bank = Bank::findOrFail($id);

        // RECEIPT
        $receipt = \App\Models\Transaction::where('mode', 'bank')
            ->where('bank_id', $id)
            ->where('type', 'receipt')
            ->sum('amount');

        // PAYMENT
        $payment = \App\Models\Transaction::where('mode', 'bank')
            ->where('bank_id', $id)
            ->where('type', 'payment')
            ->sum('amount');

        // CONTRA IN
        $contraIn = BankContra::where('to_bank_id', $id)
            ->sum('amount');

        // CONTRA OUT
        $contraOut = BankContra::where('from_bank_id', $id)
            ->sum('amount');

        $balance = ($receipt + $contraIn) - ($payment + $contraOut);

        return response()->json([

            'status' => true,

            'bank' => $bank,

            'balance' => $balance,

        ]);
    }
}