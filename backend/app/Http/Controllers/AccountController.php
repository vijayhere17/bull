<?php

namespace App\Http\Controllers;

use App\Models\Account;
use Illuminate\Http\Request;

class AccountController extends Controller
{
    public function index()
    {
        $accounts = Account::latest()->get();

        return response()->json([
            'status' => true,
            'data' => $accounts,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'account_group' => 'required|string',
            'opening_gold' => 'nullable|numeric',
            'opening_silver' => 'nullable|numeric',
            'opening_amount' => 'nullable|numeric',
            'tds' => 'nullable|numeric',
            'is_cash_bank' => 'nullable|boolean',
        ]);

        $account = Account::create([
            'name' => $request->name,
            'account_group' => $request->account_group,
            'address' => $request->address,
            'mobile_no' => $request->mobile_no,
            'opening_gold' => $request->opening_gold ?? 0,
            'opening_silver' => $request->opening_silver ?? 0,
            'opening_amount' => $request->opening_amount ?? 0,
            'tds' => $request->tds ?? 0,
            'is_cash_bank' => $request->boolean('is_cash_bank'),
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Account Added Successfully',
            'data' => $account,
        ]);
    }
}
