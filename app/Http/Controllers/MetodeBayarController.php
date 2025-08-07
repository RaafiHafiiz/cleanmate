<?php

namespace App\Http\Controllers;

use App\Models\MetodePembayaran;
use Illuminate\Database\QueryException;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MetodeBayarController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $metode = MetodePembayaran::all();

        return Inertia::render('MetodeBayar/Index', ['metode'=>$metode]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('MetodeBayar/Create');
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
            $file->move(public_path('images/metode'), $filename);
        }

        try {
            MetodePembayaran::create([
                'metode'=>$request->metode,
                'nama_rek'=>$request->nama_rek,
                'no_rek'=>$request->no_rek,
                'gambar'=>$filename
            ]);
    
            return redirect()->route('metode-bayar.index')->with('success', $request->name.' berhasil ditambahkan!');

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
        $metode = MetodePembayaran::find($id);

        return Inertia::render('MetodeBayar/Edit', ['metode'=>$metode]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $metode = MetodePembayaran::find($id);
        
        if($request->file('gambar')){
            $file = $request->file('gambar');
            $filename = date('YmdHi') . $file->getClientOriginalName();
            $file->move(public_path('images/metode'), $filename);
            $metode->gambar = $filename;
        }

        $metode->metode = $request->metode;
        $metode->nama_rek = $request->nama_rek;
        $metode->no_rek = $request->no_rek;

        $metode->save();

        return redirect()->route('metode.index')->with('success', 'Berhasil diubah!');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        MetodePembayaran::find($id)->delete();

        return redirect()->route('metode-bayar.index')->with('success', 'ID '.$id.' berhasil dihapus!');
    }
}
