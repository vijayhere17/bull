<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Havaalo extends Model
{
   protected $fillable = [

    'ref_no',
    'date',
    'from_party_id',
    'to_party_id',
    'gold',
    'silver',
    'amount',
    'description',

];

public function fromParty()
{
    return $this->belongsTo(
        Party::class,
        'from_party_id'
    );
}

public function toParty()
{
    return $this->belongsTo(
        Party::class,
        'to_party_id'
    );
}
}