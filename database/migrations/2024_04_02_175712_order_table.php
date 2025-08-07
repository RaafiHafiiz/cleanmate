<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('order', function (Blueprint $table) {
            $table->id();
            $table->foreignId('id_user');
            $table->foreignId('id_cleaner')->nullable();
            $table->foreignId('id_layanan');
            $table->foreignId('id_kota');
            $table->foreignId('id_metode')->nullable();
            $table->date('tanggal');
            $table->text('alamat');
            $table->unsignedInteger('jumlah_item')->nullable();
            $table->unsignedInteger('total_bayar');
            $table->timestamps();

            $table->foreign('id_user')->references('id')->on('users')->onDelete('cascade');
            $table->foreign('id_cleaner')->references('id')->on('users')->onDelete('cascade');
            $table->foreign('id_layanan')->references('id')->on('layanan')->onDelete('cascade');
            $table->foreign('id_kota')->references('id')->on('kota')->onDelete('cascade');
            $table->foreign('id_metode')->references('id')->on('metode_pembayaran')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
    }
};
