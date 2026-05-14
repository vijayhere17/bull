<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Transaction;

class ReportController extends Controller
{
    public function cashBankLedger(Request $request)
{
    $query = Transaction::query();

    // FILTER MODE
    if ($request->mode && $request->mode != 'all') {

        $query->whereRaw(
            'LOWER(mode) = ?',
            [strtolower($request->mode)]
        );
    }

    // FILTER FROM DATE
    if ($request->from_date) {
        $query->whereDate('date', '>=', $request->from_date);
    }

    // FILTER TO DATE
    if ($request->to_date) {
        $query->whereDate('date', '<=', $request->to_date);
    }

    $transactions = $query
        ->orderBy('date', 'desc')
        ->get();

    return response()->json([
        'status' => true,
        'data' => $transactions
    ]);
}

public function bankSummary(Request $request)
{
    $date = $request->date;

    $bankId = $request->bank_id;

    $query = \App\Models\Bank::query();

    if ($bankId && $bankId != 'all') {
        $query->where('id', $bankId);
    }

    $banks = $query->get();

    $data = [];

    foreach ($banks as $bank) {

        $transactions = \App\Models\Transaction::query()
            ->where('mode', 'bank');

        // DATE FILTER
        if ($date) {
            $transactions->whereDate('date', '<=', $date);
        }

        $totalIn = (clone $transactions)
            ->where('type', 'receipt')
            ->sum('amount');

        $totalOut = (clone $transactions)
            ->where('type', 'payment')
            ->sum('amount');

        $closing = $totalIn - $totalOut;

        $data[] = [
            'id' => $bank->id,
            'name' => $bank->name,
            'total_in' => $totalIn,
            'total_out' => $totalOut,
            'closing_balance' => $closing,
        ];
    }

    return response()->json([
        'status' => true,
        'data' => $data,
    ]);
}

public function partySummary(Request $request)
{
    $query = \App\Models\Party::query();

    // FILTER PARTY
    if ($request->party_id && $request->party_id != 'all') {

        $query->where('id', $request->party_id);
    }

    $date = $request->date;

    $parties = $query->get();

    $data = [];

    foreach ($parties as $party) {

        /*
        |--------------------------------------------------------------------------
        | RECEIPTS
        |--------------------------------------------------------------------------
        */

        $receiptQuery = \App\Models\Transaction::where(
            'party_name',
            $party->name
        )->where('type', 'receipt');

        if ($date) {

            $receiptQuery->whereDate(
                'date',
                '<=',
                $date
            );
        }

        $receipt = $receiptQuery->sum('amount');

        /*
        |--------------------------------------------------------------------------
        | PAYMENTS
        |--------------------------------------------------------------------------
        */

        $paymentQuery = \App\Models\Transaction::where(
            'party_name',
            $party->name
        )->where('type', 'payment');

        if ($date) {

            $paymentQuery->whereDate(
                'date',
                '<=',
                $date
            );
        }

        $payment = $paymentQuery->sum('amount');

        /*
        |--------------------------------------------------------------------------
        | FINAL BALANCE
        |--------------------------------------------------------------------------
        */

        $balance = $receipt - $payment;

        /*
        |--------------------------------------------------------------------------
        | GOLD SODA
        |--------------------------------------------------------------------------
        */

        $goldQuery = \App\Models\SodaEntry::where(
            'party_name',
            $party->name
        )->whereHas('item', function ($q) {

            $q->where('category', 'Gold');

        });

        if ($date) {

            $goldQuery->whereDate(
                'date',
                '<=',
                $date
            );
        }

        $goldSoda = $goldQuery->sum('quantity');

        /*
        |--------------------------------------------------------------------------
        | GOLD BILL SODA
        |--------------------------------------------------------------------------
        */

        $goldBillQuery = \App\Models\SodaEntry::where(
            'party_name',
            $party->name
        )
        ->where('mode', 'bill')
        ->whereHas('item', function ($q) {

            $q->where('category', 'Gold');

        });

        if ($date) {

            $goldBillQuery->whereDate(
                'date',
                '<=',
                $date
            );
        }

        $goldBillSoda = $goldBillQuery->sum('quantity');

        /*
        |--------------------------------------------------------------------------
        | GOLD CASH SODA
        |--------------------------------------------------------------------------
        */

        $goldCashQuery = \App\Models\SodaEntry::where(
            'party_name',
            $party->name
        )
        ->where('mode', 'cash')
        ->whereHas('item', function ($q) {

            $q->where('category', 'Gold');

        });

        if ($date) {

            $goldCashQuery->whereDate(
                'date',
                '<=',
                $date
            );
        }

        $goldCashSoda = $goldCashQuery->sum('quantity');

        /*
        |--------------------------------------------------------------------------
        | SILVER SODA
        |--------------------------------------------------------------------------
        */

        $silverQuery = \App\Models\SodaEntry::where(
            'party_name',
            $party->name
        )->whereHas('item', function ($q) {

            $q->where('category', 'Silver');

        });

        if ($date) {

            $silverQuery->whereDate(
                'date',
                '<=',
                $date
            );
        }

        $silverSoda = $silverQuery->sum('quantity');

        /*
        |--------------------------------------------------------------------------
        | SILVER BILL SODA
        |--------------------------------------------------------------------------
        */

        $silverBillQuery = \App\Models\SodaEntry::where(
            'party_name',
            $party->name
        )
        ->where('mode', 'bill')
        ->whereHas('item', function ($q) {

            $q->where('category', 'Silver');

        });

        if ($date) {

            $silverBillQuery->whereDate(
                'date',
                '<=',
                $date
            );
        }

        $silverBillSoda = $silverBillQuery->sum('quantity');

        /*
        |--------------------------------------------------------------------------
        | SILVER CASH SODA
        |--------------------------------------------------------------------------
        */

        $silverCashQuery = \App\Models\SodaEntry::where(
            'party_name',
            $party->name
        )
        ->where('mode', 'cash')
        ->whereHas('item', function ($q) {

            $q->where('category', 'Silver');

        });

        if ($date) {

            $silverCashQuery->whereDate(
                'date',
                '<=',
                $date
            );
        }

        $silverCashSoda = $silverCashQuery->sum('quantity');

        /*
        |--------------------------------------------------------------------------
        | FINAL ARRAY
        |--------------------------------------------------------------------------
        */

        $data[] = [

            'id' => $party->id,

            'name' => $party->name,

            'balance' => $balance,

            /*
            |--------------------------------------------------------------------------
            | GOLD
            |--------------------------------------------------------------------------
            */

            'gold' => $goldSoda,
            'gold_soda' => $goldSoda,
            'gold_bill_soda' => $goldBillSoda,
            'gold_cash_soda' => $goldCashSoda,

            /*
            |--------------------------------------------------------------------------
            | SILVER
            |--------------------------------------------------------------------------
            */

            'silver' => $silverSoda,
            'silver_soda' => $silverSoda,
            'silver_bill_soda' => $silverBillSoda,
            'silver_cash_soda' => $silverCashSoda,

            /*
            |--------------------------------------------------------------------------
            | RATES
            |--------------------------------------------------------------------------
            */

            'gold_rate' => 16394.6,
            'silver_rate' => 252833.3,
        ];
    }

    return response()->json([

        'status' => true,

        'data' => $data,

    ]);
}

public function itemLedger(Request $request)
{
    $itemId = $request->item_id;

    $fromDate = $request->from_date;

    $toDate = $request->to_date;

    if (!$itemId) {

        return response()->json([
            'status' => false,
            'message' => 'Item ID is required'
        ], 422);
    }

    // FIND ITEM
    $item = \App\Models\Item::find($itemId);

    if (!$item) {

        return response()->json([
            'status' => false,
            'message' => 'Item not found'
        ], 404);
    }

    /*
    |--------------------------------------------------------------------------
    | OPENING
    |--------------------------------------------------------------------------
    */

    $openingQuery = \App\Models\SodaEntry::query()
        ->where('item_name', $item->name);

    if ($fromDate) {

        $openingQuery->whereDate('date', '<', $fromDate);
    }

    $opening = $openingQuery->sum('quantity');

    /*
    |--------------------------------------------------------------------------
    | TRANSACTIONS
    |--------------------------------------------------------------------------
    */

    $transactionQuery = \App\Models\SodaEntry::query()
        ->where('item_name', $item->name);

    if ($fromDate) {

        $transactionQuery->whereDate('date', '>=', $fromDate);
    }

    if ($toDate) {

        $transactionQuery->whereDate('date', '<=', $toDate);
    }

    $transactions = $transactionQuery
        ->orderBy('date', 'asc')
        ->get();

    /*
    |--------------------------------------------------------------------------
    | PERIOD TOTAL
    |--------------------------------------------------------------------------
    */

    $periodTotal = $transactions->sum('quantity');

    /*
    |--------------------------------------------------------------------------
    | CLOSING
    |--------------------------------------------------------------------------
    */

    $closing = $opening + $periodTotal;

    return response()->json([

        'status' => true,

        'item' => [
            'id' => $item->id,
            'name' => $item->name,
        ],

        'opening' => $opening,

        'closing' => $closing,

        'transactions' => $transactions,
    ]);
}
}