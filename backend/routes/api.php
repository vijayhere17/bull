<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\SodaEntryController;
use App\Http\Controllers\PartyController;
use App\Http\Controllers\ItemController;
use App\Http\Controllers\BankController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\AccountController;

use App\Http\Controllers\Api\ReportController;
use App\Http\Controllers\Api\BankContraController;
use App\Http\Controllers\Api\HavaaloController;
use App\Http\Controllers\Api\RaniController;
use App\Http\Controllers\Api\RaniTransferController;
use App\Http\Controllers\Api\RupuController;
use App\Http\Controllers\Api\RupuTransferController;


// RUPU

Route::get('/rupus', [RupuController::class, 'index']);

Route::post('/rupus', [RupuController::class, 'store']);

Route::get('/rupus/{id}', [RupuController::class, 'show']);

Route::put('/rupus/{id}', [RupuController::class, 'update']);

Route::delete('/rupus/{id}', [RupuController::class, 'destroy']);


// RUPU TRANSFER

Route::get('/rupu-transfers', [RupuTransferController::class, 'index']);

Route::post('/rupu-transfers', [RupuTransferController::class, 'store']);

Route::get('/rupu-transfers/pending-rupus', [RupuTransferController::class, 'pendingRupus']);

Route::get('/rupu-transfers/{id}', [RupuTransferController::class, 'show']);

Route::delete('/rupu-transfers/{id}', [RupuTransferController::class, 'destroy']);

/*
|--------------------------------------------------------------------------
| Rani Transfers
|--------------------------------------------------------------------------
*/


Route::get('/rupus', [RupuController::class, 'index']);

Route::post('/rupus', [RupuController::class, 'store']);

Route::get('/rupus/{id}', [RupuController::class, 'show']);

Route::put('/rupus/{id}', [RupuController::class, 'update']);

Route::delete('/rupus/{id}', [RupuController::class, 'destroy']);

Route::get('/rupu-transfers', [RupuTransferController::class, 'index']);

Route::post('/rupu-transfers', [RupuTransferController::class, 'store']);

Route::get('/rupu-transfers/{id}', [RupuTransferController::class, 'show']);

Route::delete('/rupu-transfers/{id}', [RupuTransferController::class, 'destroy']);

Route::get('/rupu-transfers/pending-rupus', [RupuTransferController::class, 'pendingRupus']);

Route::get(
    '/rani-transfers',
    [RaniTransferController::class, 'index']
);

Route::post(
    '/rani-transfers',
    [RaniTransferController::class, 'store']
);

Route::get(
    '/rani-transfers/pending-ranis',
    [RaniTransferController::class, 'pendingRanis']
);

Route::get(
    '/rani-transfers/{id}',
    [RaniTransferController::class, 'show']
);

Route::delete(
    '/rani-transfers/{id}',
    [RaniTransferController::class, 'destroy']
);

/*
|--------------------------------------------------------------------------
| Ranis
|--------------------------------------------------------------------------
*/

Route::get(
    '/ranis',
    [RaniController::class, 'index']
);

Route::post(
    '/ranis',
    [RaniController::class, 'store']
);

Route::get(
    '/ranis/{id}',
    [RaniController::class, 'show']
);

Route::put(
    '/ranis/{id}',
    [RaniController::class, 'update']
);

Route::delete(
    '/ranis/{id}',
    [RaniController::class, 'destroy']
);

/*
|--------------------------------------------------------------------------
| Havaalos
|--------------------------------------------------------------------------
*/

Route::get('/havaalos', [HavaaloController::class, 'index']);

Route::post('/havaalos', [HavaaloController::class, 'store']);

Route::get('/havaalos/{id}', [HavaaloController::class, 'show']);

Route::put('/havaalos/{id}', [HavaaloController::class, 'update']);

Route::delete('/havaalos/{id}', [HavaaloController::class, 'destroy']);

/*
|--------------------------------------------------------------------------
| Bank Contra
|--------------------------------------------------------------------------
*/

Route::get('/bank-contras', [BankContraController::class, 'index']);

Route::post('/bank-contras', [BankContraController::class, 'store']);

Route::get('/bank-contras/{id}', [BankContraController::class, 'show']);

Route::put('/bank-contras/{id}', [BankContraController::class, 'update']);

Route::delete('/bank-contras/{id}', [BankContraController::class, 'destroy']);

Route::get(
    '/bank-balance/{id}',
    [BankContraController::class, 'bankBalance']
);

/*
|--------------------------------------------------------------------------
| Reports
|--------------------------------------------------------------------------
*/

Route::get(
    '/reports/item-ledger',
    [ReportController::class, 'itemLedger']
);

Route::get(
    '/reports/party-summary',
    [ReportController::class, 'partySummary']
);

Route::get(
    '/reports/bank-summary',
    [ReportController::class, 'bankSummary']
);

Route::get(
    '/reports/cash-bank-ledger',
    [ReportController::class, 'cashBankLedger']
);

/*
|--------------------------------------------------------------------------
| Banks
|--------------------------------------------------------------------------
*/

Route::get('/banks', [BankController::class, 'index']);

Route::post('/banks', [BankController::class, 'store']);

Route::get('/accounts', [AccountController::class, 'index']);

Route::post('/accounts', [AccountController::class, 'store']);

/*
|--------------------------------------------------------------------------
| Soda Entries
|--------------------------------------------------------------------------
*/

Route::get('/soda-entries', [SodaEntryController::class, 'index']);

Route::post('/soda-entries', [SodaEntryController::class, 'store']);

/*
|--------------------------------------------------------------------------
| Parties
|--------------------------------------------------------------------------
*/

Route::get('/parties', [PartyController::class, 'index']);

Route::post('/parties', [PartyController::class, 'store']);

/*
|--------------------------------------------------------------------------
| Items
|--------------------------------------------------------------------------
*/

Route::get('/items', [ItemController::class, 'index']);

Route::post('/items', [ItemController::class, 'store']);

/*
|--------------------------------------------------------------------------
| Transactions
|--------------------------------------------------------------------------
*/

Route::get('/transactions', [TransactionController::class, 'index']);

Route::get(
    '/transactions/receipts',
    [TransactionController::class, 'receipts']
);

Route::get(
    '/transactions/payments',
    [TransactionController::class, 'payments']
);

Route::post(
    '/transactions',
    [TransactionController::class, 'store']
);