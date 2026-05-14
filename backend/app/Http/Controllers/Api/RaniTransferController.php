<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Rani;
use App\Models\RaniTransfer;
use App\Models\RaniTransferItem;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class RaniTransferController extends Controller
{
    // =====================================
    // LIST
    // GET /api/rani-transfers
    // =====================================

   public function index()
{
    $data = RaniTransfer::with('party')
        ->latest()
        ->get();

    return response()->json([
        'status' => true,
        'data' => $data
    ]);
}

    // =====================================
    // SHOW SINGLE
    // GET /api/rani-transfers/{id}
    // =====================================

    public function show(int $id): JsonResponse
    {
        $transfer = RaniTransfer::with([
            'party',
            'items.rani',
            'items.fromParty',
            'items.toParty',
        ])->findOrFail($id);

        return response()->json([
            'success' => true,
            'data'    => $transfer,
        ]);
    }

    // =====================================
    // GET PENDING RANIS
    // =====================================

    public function pendingRanis(): JsonResponse
    {
        // ALREADY TRANSFERRED IDS
        $transferredIds =
            RaniTransferItem::pluck(
                'rani_id'
            )->toArray();

        // FETCH PENDING
        $ranis = Rani::with([
            'party',
        ])
        ->where('total_fine', '>', 0)

        // PREVENT DUPLICATE TRANSFER
        ->whereNotIn(
            'id',
            $transferredIds
        )

        ->latest()
        ->get();

        $rows = $ranis->map(function ($rani) {

            $touch = 0;

            if (
                $rani->total_gross > 0
            ) {

                $touch =
                    (
                        $rani->total_fine /
                        $rani->total_gross
                    ) * 100;
            }

            return [

                'id'         => $rani->id,

                'date'       => $rani->date,

                'party_id'   => $rani->party_id,

                'party_name' =>
                    $rani->party?->name,

                'gross'      => round(
                    $rani->total_gross,
                    3
                ),

                'actual_touch' => round(
                    $touch,
                    3
                ),

                'actual_fine' => round(
                    $rani->total_fine,
                    3
                ),
            ];
        });

        return response()->json([

            'success' => true,

            'data' => $rows,

        ]);
    }

    // =====================================
    // STORE
    // POST /api/rani-transfers
    // =====================================

    public function store(
        Request $request
    ): JsonResponse {

        $validator = Validator::make(
            $request->all(),
            [

                'date' =>
                    'required|date',

                'party_id' =>
                    'required|exists:parties,id',

                'narration' =>
                    'nullable|string',

                'items' =>
                    'required|array|min:1',

                'items.*.rani_id' =>
                    'required|exists:ranis,id',

                'items.*.gross' =>
                    'required|numeric|min:0',

                'items.*.actual_touch' =>
                    'required|numeric|min:0',

                'items.*.actual_fine' =>
                    'required|numeric|min:0',

                'items.*.changed_touch' =>
                    'required|numeric|min:0',

                'items.*.changed_fine' =>
                    'required|numeric|min:0',

            ]
        );

        if ($validator->fails()) {

            return response()->json([

                'success' => false,

                'errors' =>
                    $validator->errors(),

            ], 422);
        }

        DB::beginTransaction();

        try {

            // =====================================
            // CREATE HEADER
            // =====================================

            $transfer =
                RaniTransfer::create([

                    'date' =>
                        $request->date,

                    'party_id' =>
                        $request->party_id,

                    'narration' =>
                        $request->narration,

                    'total_gross' => 0,

                    'total_fine' => 0,

                ]);

            $totalGross = 0;

            $totalFine = 0;

            // =====================================
            // SAVE ITEMS
            // =====================================

            foreach (
                $request->items
                as $item
            ) {

                $rani =
                    Rani::findOrFail(
                        $item['rani_id']
                    );

                // PREVENT DUPLICATE TRANSFER
                $alreadyTransferred =
                    RaniTransferItem::where(
                        'rani_id',
                        $rani->id
                    )->exists();

                if (
                    $alreadyTransferred
                ) {

                    continue;
                }

                RaniTransferItem::create([

                    'rani_transfer_id' =>
                        $transfer->id,

                    'rani_id' =>
                        $rani->id,

                    'from_party_id' =>
                        $rani->party_id,

                    'to_party_id' =>
                        $request->party_id,

                    'gross' =>
                        $item['gross'],

                    'actual_touch' =>
                        $item['actual_touch'],

                    'actual_fine' =>
                        $item['actual_fine'],

                    'changed_touch' =>
                        $item['changed_touch'],

                    'changed_fine' =>
                        $item['changed_fine'],

                    'narration' =>
                        $item['narration']
                        ?? null,
                ]);

                $totalGross +=
                    $item['gross'];

                $totalFine +=
                    $item['changed_fine'];
            }

            // =====================================
            // UPDATE TOTALS
            // =====================================

            $transfer->update([

                'total_gross' =>
                    round(
                        $totalGross,
                        3
                    ),

                'total_fine' =>
                    round(
                        $totalFine,
                        3
                    ),
            ]);

            DB::commit();

            return response()->json([

                'success' => true,

                'message' =>
                    'Rani Transfer Created Successfully',

                'data' =>
                    $transfer->load([

                        'party',

                        'items',

                    ]),

            ], 201);

        } catch (\Throwable $e) {

            DB::rollBack();

            return response()->json([

                'success' => false,

                'message' =>
                    'Something went wrong',

                'error' =>
                    $e->getMessage(),

            ], 500);
        }
    }

    // =====================================
    // DELETE
    // =====================================

    public function destroy(
        int $id
    ): JsonResponse {

        $transfer =
            RaniTransfer::findOrFail($id);

        // DELETE ITEMS
        $transfer->items()->delete();

        // DELETE HEADER
        $transfer->delete();

        return response()->json([

            'success' => true,

            'message' =>
                'Transfer Deleted Successfully',

        ]);
    }
}