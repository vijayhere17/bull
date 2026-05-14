<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RaniItem extends Model
{
    protected $fillable = [
        'rani_id',
        'gross',
        'touch',
        'fine',
        'fine_after_badlo',
        'narration',
    ];

    public function rani()
    {
        return $this->belongsTo(Rani::class, 'rani_id');
    }
}