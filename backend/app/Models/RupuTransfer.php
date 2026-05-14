<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RupuTransfer extends Model
{
    protected $fillable = [
        'date',
        'party_id',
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
}