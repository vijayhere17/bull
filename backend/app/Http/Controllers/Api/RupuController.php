<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Rupu;
use App\Models\RupuItem;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class RupuController extends Controller
{
    // GET /api/rupus
    public function index(Request $request): JsonResponse
    {
        $query = Rupu::with(['party', 'bank', 'items'])
            ->orderByDesc('date')
            ->orderByDesc('id');

        if ($request->filled('party_id')) {
            $query->where('party_id', $request->party_id);
        }

        if ($request->filled('date_from')) {
            $query->whereDate('date', '>=', $request->date_from);
        }

        if ($request->filled('date_to')) {
            $query->whereDate('date', '<=', $request->date_to);
        }

        $rupus = $query->paginate($request->get('per_page', 15));

        return response()->json([
            'success' => true,
            'data'    => $rupus,
        ]);
    }

    // POST /api/rupus
    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'date'                 => 'required|date',
            'party_id'             => 'required|exists:parties,id',
            'bank_id'              => 'nullable|exists:banks,id',

            'gold'                 => 'nullable|numeric|min:0',
            'gold_qty'             => 'nullable|numeric|min:0',
            'gold_rate'            => 'nullable|numeric|min:0',
            'gold_rate_amount'     => 'nullable|numeric|min:0',

            'amount'               => 'nullable|numeric',
            'badlo'                => 'nullable|numeric',
            'narration'            => 'nullable|string',

            'items'                => 'required|array|min:1',
            'items.*.gross'        => 'required|numeric|min:0',
            'items.*.touch'        => 'required|numeric|min:0|max:100',
            'items.*.narration'    => 'nullable|string',
        ]);

        if ($validator->fails()) {

            return response()->json([
                'success' => false,
                'errors'  => $validator->errors(),
            ], 422);
        }

        DB::beginTransaction();

        try {

            $rupu = Rupu::create([
                'date'              => $request->date,
                'party_id'          => $request->party_id,
                'bank_id'           => $request->bank_id,

                'gold'              => $request->gold ?? 0,
                'gold_qty'          => $request->gold_qty ?? 0,
                'gold_rate'         => $request->gold_rate ?? 0,
                'gold_rate_amount'  => $request->gold_rate_amount ?? 0,

                'amount'            => $request->amount ?? 0,
                'badlo'             => $request->badlo ?? 0,
                'narration'         => $request->narration,

                'total_gross'       => 0,
                'total_fine'        => 0,
            ]);

            $totalGross = 0;
            $totalFine  = 0;

            $badlo = (float) ($request->badlo ?? 0);

            foreach ($request->items as $itemData) {

                $gross = (float) $itemData['gross'];
                $touch = (float) $itemData['touch'];

                $fine = round(($gross * $touch) / 100, 3);

                $fineAfterBadlo = round(
                    $fine - (($fine * $badlo) / 100),
                    3
                );

                RupuItem::create([
                    'rupu_id'           => $rupu->id,
                    'gross'             => $gross,
                    'touch'             => $touch,
                    'fine'              => $fine,
                    'fine_after_badlo'  => $fineAfterBadlo,
                    'narration'         => $itemData['narration'] ?? null,
                ]);

                $totalGross += $gross;
                $totalFine  += $fineAfterBadlo;
            }

            $rupu->update([
                'total_gross' => round($totalGross, 3),
                'total_fine'  => round($totalFine, 3),
            ]);

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Rupu entry created successfully.',
                'data'    => $rupu->load(['party', 'bank', 'items']),
            ], 201);

        } catch (\Throwable $e) {

            DB::rollBack();

            return response()->json([
                'success' => false,
                'message' => 'Something went wrong.',
                'error'   => $e->getMessage(),
            ], 500);
        }
    }

    // GET /api/rupus/{id}
    public function show(int $id): JsonResponse
    {
        $rupu = Rupu::with(['party', 'bank', 'items'])
            ->findOrFail($id);

        return response()->json([
            'success' => true,
            'data'    => $rupu,
        ]);
    }

    // PUT /api/rupus/{id}
    public function update(Request $request, int $id): JsonResponse
    {
        $rupu = Rupu::findOrFail($id);

        $validator = Validator::make($request->all(), [
            'date'                 => 'required|date',
            'party_id'             => 'required|exists:parties,id',
            'bank_id'              => 'nullable|exists:banks,id',

            'gold'                 => 'nullable|numeric|min:0',
            'gold_qty'             => 'nullable|numeric|min:0',
            'gold_rate'            => 'nullable|numeric|min:0',
            'gold_rate_amount'     => 'nullable|numeric|min:0',

            'amount'               => 'nullable|numeric',
            'badlo'                => 'nullable|numeric',
            'narration'            => 'nullable|string',

            'items'                => 'required|array|min:1',
            'items.*.gross'        => 'required|numeric|min:0',
            'items.*.touch'        => 'required|numeric|min:0|max:100',
            'items.*.narration'    => 'nullable|string',
        ]);

        if ($validator->fails()) {

            return response()->json([
                'success' => false,
                'errors'  => $validator->errors(),
            ], 422);
        }

        DB::beginTransaction();

        try {

            $rupu->update([
                'date'              => $request->date,
                'party_id'          => $request->party_id,
                'bank_id'           => $request->bank_id,

                'gold'              => $request->gold ?? 0,
                'gold_qty'          => $request->gold_qty ?? 0,
                'gold_rate'         => $request->gold_rate ?? 0,
                'gold_rate_amount'  => $request->gold_rate_amount ?? 0,

                'amount'            => $request->amount ?? 0,
                'badlo'             => $request->badlo ?? 0,
                'narration'         => $request->narration,
            ]);

            $rupu->items()->delete();

            $totalGross = 0;
            $totalFine  = 0;

            $badlo = (float) ($request->badlo ?? 0);

            foreach ($request->items as $itemData) {

                $gross = (float) $itemData['gross'];
                $touch = (float) $itemData['touch'];

                $fine = round(($gross * $touch) / 100, 3);

                $fineAfterBadlo = round(
                    $fine - (($fine * $badlo) / 100),
                    3
                );

                RupuItem::create([
                    'rupu_id'           => $rupu->id,
                    'gross'             => $gross,
                    'touch'             => $touch,
                    'fine'              => $fine,
                    'fine_after_badlo'  => $fineAfterBadlo,
                    'narration'         => $itemData['narration'] ?? null,
                ]);

                $totalGross += $gross;
                $totalFine  += $fineAfterBadlo;
            }

            $rupu->update([
                'total_gross' => round($totalGross, 3),
                'total_fine'  => round($totalFine, 3),
            ]);

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Rupu entry updated successfully.',
                'data'    => $rupu->load(['party', 'bank', 'items']),
            ]);

        } catch (\Throwable $e) {

            DB::rollBack();

            return response()->json([
                'success' => false,
                'message' => 'Something went wrong.',
                'error'   => $e->getMessage(),
            ], 500);
        }
    }

    // DELETE /api/rupus/{id}
    public function destroy(int $id): JsonResponse
    {
        $rupu = Rupu::findOrFail($id);

        $rupu->items()->delete();

        $rupu->delete();

        return response()->json([
            'success' => true,
            'message' => 'Rupu entry deleted successfully.',
        ]);
    }
}