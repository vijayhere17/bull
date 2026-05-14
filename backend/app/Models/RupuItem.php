<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RupuItem extends Model
{
    protected $fillable = [
        'rupu_id',
        'gross',
        'touch',
        'fine',
        'fine_after_badlo',
        'narration',
    ];

    public function rupu()
    {
        return $this->belongsTo(Rupu::class);
    }
}