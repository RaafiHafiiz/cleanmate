<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class OrderTime extends Model
{
    use HasFactory;

    protected $table = 'order_time';

    protected $fillable = [
        'id_order',
        'id_waktu'
    ];

    public function order() : BelongsTo
    {
        return $this->belongsTo(Order::class, 'id_order');
    }

    public function waktu() : BelongsTo
    {
        return $this->belongsTo(Waktu::class, 'id_waktu');
    }
}
