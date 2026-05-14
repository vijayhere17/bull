<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\Rupu;
use App\Models\RupuTransfer;

class RupuTransferController extends Controller
{
    public function index()
    {
        $data = RupuTransfer::with('party')
            ->latest()
            ->get();

        return response()->json([
            'status' => true,
            'data' => $data
        ]);
    }

    public function pendingRupus()
    {
        $data = Rupu::with('party')
            ->latest()
            ->get();

        return response()->json([
            'status' => true,
            'data' => $data
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([

            'date' => 'required',

            'party_id' => 'required',

            'items' => 'required|array|min:1',

        ]);

        $totalGross = 0;

        $totalFine = 0;

        foreach ($request->items as $item) {

            if (!empty($item['checked'])) {

                $totalGross += (float) $item['changed_touch'];

                $totalFine += (float) $item['changed_fine'];

            }
        }

        $transfer = RupuTransfer::create([

            'date' => $request->date,

            'party_id' => $request->party_id,

            'narration' => $request->narration,

            'total_gross' => $totalGross,

            'total_fine' => $totalFine,

        ]);

        return response()->json([

            'status' => true,

            'message' => 'Rupu Transfer Added Successfully',

            'data' => $transfer

        ]);
    }

    public function show($id)
    {
        $data = RupuTransfer::with('party')
            ->findOrFail($id);

        return response()->json([

            'status' => true,

            'data' => $data

        ]);
    }

    public function destroy($id)
    {
        $data = RupuTransfer::findOrFail($id);

        $data->delete();

        return response()->json([

            'status' => true,

            'message' => 'Deleted Successfully'

        ]);
    }
}