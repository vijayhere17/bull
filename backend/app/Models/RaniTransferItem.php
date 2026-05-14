<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RaniTransferItem extends Model
{
    protected $fillable = [
        'rani_transfer_id',
        'rani_id',

        'from_party_id',
        'to_party_id',

        'gross',

        'actual_touch',
        'actual_fine',

        'changed_touch',
        'changed_fine',

        'narration',
    ];

    // =====================================
    // TRANSFER
    // =====================================

    public function transfer()
    {
        return $this->belongsTo(
            RaniTransfer::class,
            'rani_transfer_id'
        );
    }

    // =====================================
    // RANI
    // =====================================

    public function rani()
    {
        return $this->belongsTo(
            Rani::class,
            'rani_id'
        );
    }

    // =====================================
    // FROM PARTY
    // =====================================

    public function fromParty()
    {
        return $this->belongsTo(
            Party::class,
            'from_party_id'
        );
    }

    // =====================================
    // TO PARTY
    // =====================================

    public function toParty()
    {
        return $this->belongsTo(
            Party::class,
            'to_party_id'
        );
    }
}