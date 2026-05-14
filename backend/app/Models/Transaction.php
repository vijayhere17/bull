<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    protected $fillable = [
        'ref_no',
        'date',
        'party_name',
        'type',
        'mode',
        'amount',
        'remarks',
    ];
}