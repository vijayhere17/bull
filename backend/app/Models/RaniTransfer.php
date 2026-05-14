<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RaniTransfer extends Model
{
    protected $fillable = [
        'date',
        'party_id',
        'narration',
        'total_gross',
        'total_fine',
    ];

    // =====================================
    // PARTY
    // =====================================

    public function party()
    {
        return $this->belongsTo(
            Party::class,
            'party_id'
        );
    }

    // =====================================
    // ITEMS
    // =====================================

    public function items()
    {
        return $this->hasMany(
            RaniTransferItem::class,
            'rani_transfer_id'
        );
    }
}