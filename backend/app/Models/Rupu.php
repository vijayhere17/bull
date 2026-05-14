<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Rupu extends Model
{
    protected $fillable = [
        'date',
        'party_id',
        'bank_id',

        'gold',
        'gold_qty',
        'gold_rate',
        'gold_rate_amount',

        'amount',
        'badlo',

        'total_gross',
        'total_fine',

        'narration',
    ];

    protected $casts = [
        'date' => 'date',
    ];

    public function party()
    {
        return $this->belongsTo(Party::class);
    }

    public function bank()
    {
        return $this->belongsTo(Bank::class);
    }

    public function items()
    {
        return $this->hasMany(RupuItem::class);
    }
}