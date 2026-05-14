<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BankContra extends Model
{
    protected $fillable = [

        'date',

        'from_bank_id',

        'to_bank_id',

        'amount',

        'narration',

    ];

    /*
    |--------------------------------------------------------------------------
    | FROM BANK
    |--------------------------------------------------------------------------
    */
    public function fromBank()
    {
        return $this->belongsTo(
            Bank::class,
            'from_bank_id'
        );
    }

    /*
    |--------------------------------------------------------------------------
    | TO BANK
    |--------------------------------------------------------------------------
    */
    public function toBank()
    {
        return $this->belongsTo(
            Bank::class,
            'to_bank_id'
        );
    }
}