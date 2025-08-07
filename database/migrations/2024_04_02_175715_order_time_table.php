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
        Schema::create('order_time', function (Blueprint $table) {
            $table->id();
            $table->foreignId('id_order');
            $table->foreignId('id_waktu');
            $table->timestamps();

            $table->foreign('id_order')->references('id')->on('order')->onDelete('cascade');
            $table->foreign('id_waktu')->references('id')->on('waktu')->onDelete('cascade');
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
