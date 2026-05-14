<?php

namespace App\Http\Controllers;

use App\Models\Item;
use Illuminate\Http\Request;

class ItemController extends Controller
{
    // GET ALL ITEMS
    public function index()
    {
        $items = Item::latest()->get();

        return response()->json([
            'status' => true,
            'data' => $items
        ]);
    }

    // STORE ITEM
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'opening_stock' => 'required|numeric',
        ]);

        $item = Item::create([
            'name' => $request->name,
            'opening_stock' => $request->opening_stock,
            'stock' => $request->opening_stock,
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Item Added Successfully',
            'data' => $item
        ]);
    }
}