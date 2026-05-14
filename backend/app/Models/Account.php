<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Account extends Model
{
    protected $fillable = [
        'name',
        'account_group',
        'address',
        'mobile_no',
        'opening_gold',
        'opening_silver',
        'opening_amount',
        'tds',
        'is_cash_bank',
    ];

    protected $casts = [
        'opening_gold' => 'decimal:3',
        'opening_silver' => 'decimal:3',
        'opening_amount' => 'decimal:2',
        'tds' => 'decimal:2',
        'is_cash_bank' => 'boolean',
    ];
}
