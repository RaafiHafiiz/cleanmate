<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class MetodePembayaran extends Model
{
    use HasFactory;

    protected $table = 'metode_pembayaran';

    protected $fillable = [
        'metode',
        'nama_rek',
        'no_rek',
        'gambar'
    ];

    public function order() : HasMany 
    {
        return $this->hasMany(Order::class, 'id_metode');
    }
}
