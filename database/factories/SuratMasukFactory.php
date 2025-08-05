<?php

namespace Database\Factories;

use App\Models\SuratMasuk;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\SuratMasuk>
 */
class SuratMasukFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<\App\Models\SuratMasuk>
     */
    protected $model = SuratMasuk::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'nomor_surat' => $this->faker->unique()->regexify('[0-9]{3}/[A-Z]{3}/[0-9]{4}'),
            'tanggal_terima' => $this->faker->dateTimeBetween('-3 months', 'now'),
            'tanggal_surat' => $this->faker->dateTimeBetween('-4 months', '-1 day'),
            'pengirim' => $this->faker->company(),
            'perihal' => $this->faker->sentence(random_int(3, 8)),
            'isi_ringkas' => $this->faker->optional(0.7)->paragraph(),
            'file_surat' => $this->faker->optional(0.3)->filePath(),
            'status' => $this->faker->randomElement(['Menunggu', 'Diproses', 'Selesai']),
            'disposisi' => $this->faker->optional(0.5)->sentence(),
            'user_id' => User::factory(),
        ];
    }

    /**
     * Indicate that the surat is waiting.
     */
    public function menunggu(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'Menunggu',
        ]);
    }

    /**
     * Indicate that the surat is being processed.
     */
    public function diproses(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'Diproses',
        ]);
    }

    /**
     * Indicate that the surat is completed.
     */
    public function selesai(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'Selesai',
        ]);
    }
}