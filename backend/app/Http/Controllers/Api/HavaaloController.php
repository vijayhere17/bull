<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Havaalo;

class HavaaloController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | LIST
    |--------------------------------------------------------------------------
    */
    public function index(Request $request)
    {
        $query = Havaalo::with([
            'fromParty',
            'toParty'
        ]);

        // DATE FILTER
        if ($request->date) {

            $query->whereDate(
                'date',
                $request->date
            );
        }

        // FROM FILTER
        if (
            $request->from_party_id &&
            $request->from_party_id != 'all'
        ) {

            $query->where(
                'from_party_id',
                $request->from_party_id
            );
        }

        // TO FILTER
        if (
            $request->to_party_id &&
            $request->to_party_id != 'all'
        ) {

            $query->where(
                'to_party_id',
                $request->to_party_id
            );
        }

        $data = $query
            ->latest()
            ->get();

        return response()->json([

            'status' => true,

            'data' => $data,

        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | STORE
    |--------------------------------------------------------------------------
    */
    public function store(Request $request)
    {
        $request->validate([

            'date' => 'required',

            'from_party_id' =>
                'required|exists:parties,id',

            'to_party_id' =>
                'required|exists:parties,id',

            'amount' =>
                'nullable|numeric',

            'gold' =>
                'nullable|numeric',

            'silver' =>
                'nullable|numeric',

            'description' =>
                'nullable|string',

        ]);

        $last =
            Havaalo::latest()->first();

        $nextId =
            $last ? ($last->id + 1) : 1;

        $refNo =
            'HV-' .
            str_pad(
                $nextId,
                3,
                '0',
                STR_PAD_LEFT
            );

        $havaalo = Havaalo::create([

            'ref_no' => $refNo,

            'date' => $request->date,

            'from_party_id' =>
                $request->from_party_id,

            'to_party_id' =>
                $request->to_party_id,

            'gold' =>
                $request->gold ?? 0,

            'silver' =>
                $request->silver ?? 0,

            'amount' =>
                $request->amount ?? 0,

            'description' =>
                $request->description,

        ]);

        return response()->json([

            'status' => true,

            'message' =>
                'Havaalo Added Successfully',

            'data' => $havaalo,

        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | SHOW
    |--------------------------------------------------------------------------
    */
    public function show($id)
    {
        $havaalo = Havaalo::with([
            'fromParty',
            'toParty'
        ])->findOrFail($id);

        return response()->json([

            'status' => true,

            'data' => $havaalo,

        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | UPDATE
    |--------------------------------------------------------------------------
    */
    public function update(
        Request $request,
        $id
    ) {

        $request->validate([

            'date' => 'required',

            'from_party_id' =>
                'required|exists:parties,id',

            'to_party_id' =>
                'required|exists:parties,id',

            'amount' =>
                'nullable|numeric',

            'gold' =>
                'nullable|numeric',

            'silver' =>
                'nullable|numeric',

            'description' =>
                'nullable|string',

        ]);

        $havaalo =
            Havaalo::findOrFail($id);

        $havaalo->update([

            'date' =>
                $request->date,

            'from_party_id' =>
                $request->from_party_id,

            'to_party_id' =>
                $request->to_party_id,

            'gold' =>
                $request->gold ?? 0,

            'silver' =>
                $request->silver ?? 0,

            'amount' =>
                $request->amount ?? 0,

            'description' =>
                $request->description,

        ]);

        return response()->json([

            'status' => true,

            'message' =>
                'Havaalo Updated Successfully',

        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | DELETE
    |--------------------------------------------------------------------------
    */
    public function destroy($id)
    {
        $havaalo =
            Havaalo::findOrFail($id);

        $havaalo->delete();

        return response()->json([

            'status' => true,

            'message' =>
                'Havaalo Deleted Successfully',

        ]);
    }
}