<?php

namespace Database\Seeders;

use App\Models\Kota;
use App\Models\Waktu;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DbSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        for ($hour = 7; $hour <= 17; $hour++) {
            // Create a record for each hour slot
            Waktu::create([
                'nama' => sprintf('%02d.00 - %02d.00 WIB', $hour, $hour + 1),
                'available' => true
            ]);
        }

        Kota::create([
            'nama' => 'Jakarta'
        ]);

        Kota::create([
            'nama' => 'Bogor'
        ]);

        Kota::create([
            'nama' => 'Depok'
        ]);

        Kota::create([
            'nama' => 'Tangerang'
        ]);

        Kota::create([
            'nama' => 'Bekasi'
        ]);
    }
}
