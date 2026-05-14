<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Rani extends Model
{
    protected $fillable = [
        'ref_no',
        'date',
        'party_id',
        'bank_id',

        'gold',
        'gold_qty',
        'gold_rate',
        'gold_rate_amount',

        'amount',
        'badlo',
        'narration',

        'total_gross',
        'total_fine',
    ];

    // ──────────────────────────────────────────────
    // PARTY RELATION
    // ──────────────────────────────────────────────
    public function party()
    {
        return $this->belongsTo(Party::class, 'party_id');
    }

    // ──────────────────────────────────────────────
    // BANK RELATION
    // ──────────────────────────────────────────────
    public function bank()
    {
        return $this->belongsTo(Bank::class, 'bank_id');
    }

    // ──────────────────────────────────────────────
    // ITEMS RELATION
    // ──────────────────────────────────────────────
    public function items()
    {
        return $this->hasMany(RaniItem::class, 'rani_id');
    }
}