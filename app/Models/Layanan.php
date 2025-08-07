<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Layanan extends Model
{
    use HasFactory;

    protected $table = 'layanan';

    protected $fillable = [
        'nama',
        'harga',
        'satuan',
        'detail',
        'gambar'
    ];

    public function order() : HasMany 
    {
        return $this->hasMany(Order::class, 'id_layanan');
    }
}
