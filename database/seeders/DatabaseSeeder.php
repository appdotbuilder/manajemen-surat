<?php

namespace Database\Seeders;

use App\Models\SuratKeluar;
use App\Models\SuratMasuk;
use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create admin user
        $admin = User::factory()->create([
            'name' => 'Admin Sistem',
            'email' => 'admin@example.com',
        ]);

        // Create test user
        $testUser = User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        // Create sample surat masuk
        SuratMasuk::factory(15)->create([
            'user_id' => $admin->id,
        ]);

        SuratMasuk::factory(10)->create([
            'user_id' => $testUser->id,
        ]);

        // Create sample surat keluar
        SuratKeluar::factory(12)->create([
            'user_id' => $admin->id,
        ]);

        SuratKeluar::factory(8)->create([
            'user_id' => $testUser->id,
        ]);
    }
}
