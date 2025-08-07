<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Waktu extends Model
{
    use HasFactory;

    protected $table = 'waktu';

    protected $fillable = [
        'nama'
    ];

    public function orderTime() : HasMany
    {
        return $this->hasMany(OrderTime::class, 'id_waktu');
    }
}
