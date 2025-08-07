<?php

namespace App\Http\Controllers;

use App\Models\Waktu;
use Illuminate\Http\Request;
use Inertia\Inertia;

class JamController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $waktu = Waktu::all();

        return Inertia::render('JamOperasional/Index', ['waktu' => $waktu]);
    }

    public function disable(string $id)
    {
        $waktu = Waktu::find($id);
        $waktu->available = false;
        $waktu->save();

        return redirect()->route('jam.index')->with('success', $waktu->nama.' berhasil ditutup!');
    }

    public function enable(string $id)
    {
        $waktu = Waktu::find($id);
        $waktu->available = true;
        $waktu->save();

        return redirect()->route('jam.index')->with('success', $waktu->nama.' berhasil dibuka!');
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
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
