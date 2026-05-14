<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SodaEntry extends Model
{
    protected $fillable = [
        'ref_no',
        'date',
        'party_name',
        'item_name',
        'quantity',
        'rate',
        'total',
        'mode',
        'reference',
    ];

    public function item()
    {
        return $this->belongsTo(Item::class, 'item_name', 'name');
    }
}