<?php

namespace Database\Factories;

use App\Models\SuratKeluar;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\SuratKeluar>
 */
class SuratKeluarFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<\App\Models\SuratKeluar>
     */
    protected $model = SuratKeluar::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'nomor_surat' => $this->faker->unique()->regexify('[0-9]{3}/OUT/[0-9]{4}'),
            'tanggal_surat' => $this->faker->dateTimeBetween('-2 months', 'now'),
            'tujuan' => $this->faker->company(),
            'perihal' => $this->faker->sentence(random_int(3, 8)),
            'isi_ringkas' => $this->faker->optional(0.7)->paragraph(),
            'file_surat' => $this->faker->optional(0.4)->filePath(),
            'status' => $this->faker->randomElement(['Draft', 'Dikirim', 'Arsip']),
            'keterangan' => $this->faker->optional(0.4)->sentence(),
            'user_id' => User::factory(),
        ];
    }

    /**
     * Indicate that the surat is a draft.
     */
    public function draft(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'Draft',
        ]);
    }

    /**
     * Indicate that the surat has been sent.
     */
    public function dikirim(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'Dikirim',
        ]);
    }

    /**
     * Indicate that the surat is archived.
     */
    public function arsip(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'Arsip',
        ]);
    }
}