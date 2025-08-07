<?php

namespace App\Http\Controllers;

use App\Models\Kota;
use App\Models\Layanan;
use App\Models\MetodePembayaran;
use App\Models\Order;
use App\Models\OrderTime;
use App\Models\Transaksi;
use App\Models\User;
use App\Models\Waktu;
use Carbon\Carbon;
use Illuminate\Database\QueryException;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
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
        $waktu = Waktu::all();
        $layanan = Layanan::all();
        $kota = Kota::all();

        return Inertia::render('Order/Create', ['waktu'=>$waktu, 'layanan'=>$layanan, 'kota'=>$kota]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            $layanan = Layanan::find($request->id_layanan);

            $bayar = 0;

            if($layanan->satuan == 'item'){
                $bayar = $layanan->harga * $request->jumlah_item;
            }
            else if($layanan->satuan == 'jam'){
                $bayar = count($request->id_waktu) * $layanan->harga;
            }

            $order = Order::create([
                'id_user' => $request->id_user,
                'id_layanan' => $request->id_layanan,
                'id_kota' => $request->id_kota,
                'alamat' => $request->alamat,
                'jumlah_item'=>$request->jumlah_item,
                'total_bayar' => $bayar,
                'tanggal'=>$request->tanggal
            ]);

            foreach($request->id_waktu as $w){
                OrderTime::create([
                    'id_order'=>$order->id,
                    'id_waktu'=>$w
                ]);
            }
    
            return redirect()->route('order.show', $order->id)->with('success', 'Berhasil Memesan!');

        } catch (QueryException $e) {
            return redirect()->back()->with('error', $e->getMessage());
        }
    }

    public function userIndex(Request $request)
    {
        $order = Order::with('layanan')->with('transaksi')->with('orderTime.waktu')->with('kota')->where('id_user', $request->query('id'))->get();

        return Inertia::render('Order/UserIndex', ['order'=>$order]);
    }

    public function adminIndex(Request $request)
    {
        $order = Order::with('layanan')->with('transaksi')->with('orderTime.waktu')->with('kota')->get();

        return Inertia::render('Order/AdminIndex', ['order'=>$order]);
    }
    
    public function todayIndex(Request $request)
    {
        $order = Order::with('layanan')->with('transaksi')->with('orderTime.waktu')->with('kota')->whereDate('tanggal','=', Carbon::now()->toDateString())->get();

        return Inertia::render('Order/TodayIndex', ['order'=>$order]);
    }

    public function todayCleaner(Request $request)
    {
        $order = Order::with('layanan')->with('transaksi')->with('orderTime.waktu')->with('kota')->where('id_cleaner', $request->query('id'))->whereDate('tanggal','=', Carbon::now()->toDateString())->get();

        return Inertia::render('Order/UserIndex', ['order'=>$order]);
    }

    public function cleanerIndex(Request $request)
    {
        $order = Order::with('layanan')->with('transaksi')->with('orderTime.waktu')->with('kota')->where('id_cleaner', $request->query('id'))->get();

        return Inertia::render('Order/UserIndex', ['order'=>$order]);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $order = Order::with('layanan')->with('transaksi')->with('cleaner')->with('orderTime.waktu')->with('kota')->find($id);
        $metode = MetodePembayaran::all();

        return Inertia::render('Order/Show', ['order'=>$order, 'metode'=>$metode]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $order = Order::with('layanan')->with('user')->with('metode')->with('transaksi')->with('orderTime.waktu')->with('kota')->find($id);
        $cleaner = User::where('role', 'cleaner')->get();

        return Inertia::render('Order/Edit', ['order'=>$order, 'cleaner'=>$cleaner]);
    }

    public function adminShow(string $id)
    {
        $order = Order::with('layanan')->with('user')->with('cleaner')->with('metode')->with('transaksi')->with('orderTime.waktu')->with('kota')->find($id);

        return Inertia::render('Order/AdminShow', ['order'=>$order]);
    }

    
    public function indexMonth(Request $request)
    {
        $month = $request->query('month');

        $order = Order::with('layanan')->with('transaksi')->with('orderTime.waktu')->with('kota')->get();

        if($month){
            $order = Order::with('layanan')->with('transaksi')->with('orderTime.waktu')->whereYear('tanggal', Carbon::now()->year)->whereMonth('tanggal', $month)->with('kota')->get();
        }

        return Inertia::render('Order/AdminIndex', ['order'=>$order, 'param'=>$month]);
    }

    public function addCancel(string $id)
    {
        $order = Order::find($id);

        $transaksi = Transaksi::where('id_order', $id)->first();
        $transaksi->status = 'Pengajuan Batal';

        $order->save();
        $transaksi->save();

        return redirect()->back()->with('success', 'Berhasil Mengajukan Pembatalan!');
    }

    public function accCancel(string $id)
    {
        $order = Order::find($id);

        $transaksi = Transaksi::where('id_order', $id)->first();
        $transaksi->status = 'Dibatalkan';

        $order->save();
        $transaksi->save();

        return redirect()->back()->with('success', 'Berhasil Membatalkan Pesanan!');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $order = Order::find($id);
        $order->id_cleaner = $request->id_cleaner;

        $transaksi = Transaksi::find($request->id_transaksi);
        $transaksi->status = 'Dalam Proses';

        $order->save();
        $transaksi->save();

        return redirect()->route('order.today-index')->with('success', 'Berhasil diproses!');
    }

    public function finishOrder(string $id)
    {
        $order = Order::find($id);
        $transaksi = Transaksi::where('id_order', $order->id)->first();
        $transaksi->status = 'Selesai';
        $transaksi->save();

        return redirect()->route('order.cleaner-today')->with('success', 'ID '.$id.' berhasil diselesaikan!');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        Order::find($id)->delete();

        return redirect()->route('order.user-index', ['id'=>auth()->user()->id])->with('success', 'ID '.$id.' berhasil dihapus!');
    }
}
