<?php

namespace App\Http\Controllers;

use App\Models\Layanan;
use Illuminate\Database\QueryException;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LayananController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $layanan = Layanan::all();

        return Inertia::render('Layanan/Index', ['layanan' => $layanan]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Layanan/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $filename = null;
        if($request->file('gambar')){
            $file = $request->file('gambar');
            $filename = date('YmdHi') . $file->getClientOriginalName();
            $file->move(public_path('images/layanan'), $filename);
        }

        try {
            Layanan::create([
                'nama'=>$request->nama,
                'harga'=>$request->harga,
                'detail'=>$request->detail,
                'satuan'=>$request->satuan,
                'gambar'=>$filename
            ]);
    
            return redirect()->route('layanan.index')->with('success', $request->name.' berhasil ditambahkan!');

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
        $layanan = Layanan::find($id);

        return Inertia::render('Layanan/Edit', ['layanan'=>$layanan]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $layanan = Layanan::find($id);
        
        if($request->file('gambar')){
            $file = $request->file('gambar');
            $filename = date('YmdHi') . $file->getClientOriginalName();
            $file->move(public_path('images/layanan'), $filename);
            $layanan->gambar = $filename;
        }

        $layanan->nama = $request->nama;
        $layanan->harga = $request->harga;
        $layanan->detail = $request->detail;

        $layanan->save();

        return redirect()->route('layanan.index')->with('success', 'Berhasil diubah!');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        Layanan::find($id)->delete();

        return redirect()->route('layanan.index')->with('success', 'ID '.$id.' berhasil dihapus!');
    }
}
