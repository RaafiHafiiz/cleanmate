<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Order extends Model
{
    use HasFactory;

    protected $table = 'order';

    protected $fillable = [
        'id_user',
        'id_cleaner',
        'id_layanan',
        'id_kota',
        'id_metode',
        'tanggal',
        'alamat',
        'jumlah_item',
        'total_bayar'
    ];

    public function user() : BelongsTo
    {
        return $this->belongsTo(User::class, 'id_user');
    }

    public function cleaner() : BelongsTo
    {
        return $this->belongsTo(User::class, 'id_cleaner');
    }

    public function layanan() : BelongsTo
    {
        return $this->belongsTo(Layanan::class, 'id_layanan');
    }

    public function kota() : BelongsTo
    {
        return $this->belongsTo(Kota::class, 'id_kota');
    }

    public function metode() : BelongsTo
    {
        return $this->belongsTo(MetodePembayaran::class, 'id_metode');
    }

    public function orderTime() : HasMany
    {
        return $this->hasMany(OrderTime::class, 'id_order');
    }

    public function transaksi() : HasOne
    {
        return $this->hasOne(Transaksi::class, 'id_order');
    }
}
