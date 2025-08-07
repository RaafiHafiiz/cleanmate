<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Transaksi;
use Illuminate\Database\QueryException;
use Illuminate\Http\Request;

class TransaksiController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            $order = Order::find($request->id_order);
            $order->id_metode = $request->id_metode;

            $filename = '';

            if($request->file('bukti_bayar')){
                $file = $request->file('bukti_bayar');
                $filename = date('YmdHi') . $file->getClientOriginalName();
                $file->move(public_path('images/transaksi'), $filename);
            }

            Transaksi::create([
                'id_order' => $request->id_order,
                'bukti_bayar' => $filename,
                'status' => 'Sudah Bayar'
            ]);

            $order->save();
    
            return redirect()->back()->with('success', 'Berhasil Bayar!');

        } catch (QueryException $e) {
            return redirect()->back()->with('error', $e->getMessage());
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
