<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Party extends Model
{
    protected $fillable = [
        'name',
        'gold_balance',
        'silver_balance',
        'cash_balance',
    ];
}