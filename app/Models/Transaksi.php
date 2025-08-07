<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Transaksi extends Model
{
    use HasFactory;

    protected $table = 'transaksi';

    protected $fillable = [
        'id_order',
        'status',
        'bukti_bayar'
    ];

    public function order() : BelongsTo
    {
        return $this->belongsTo(Order::class, 'id_order');
    }
}
