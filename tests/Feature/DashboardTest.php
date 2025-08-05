<?php

namespace Tests\Feature;

use App\Models\SuratKeluar;
use App\Models\SuratMasuk;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    protected User $user;

    protected function setUp(): void
    {
        parent::setUp();
        $this->user = User::factory()->create();
    }

    public function test_can_view_dashboard(): void
    {
        // Create sample data
        SuratMasuk::factory()->count(5)->create(['user_id' => $this->user->id]);
        SuratKeluar::factory()->count(3)->create(['user_id' => $this->user->id]);

        $response = $this->actingAs($this->user)
            ->get(route('dashboard'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->component('dashboard')
                ->has('suratMasukStats')
                ->has('suratKeluarStats')
                ->has('recentSuratMasuk')
                ->has('recentSuratKeluar')
                ->where('suratMasukStats.total', 5)
                ->where('suratKeluarStats.total', 3)
        );
    }

    public function test_dashboard_shows_correct_statistics(): void
    {
        // Create surat masuk with different statuses
        SuratMasuk::factory()->count(2)->create([
            'user_id' => $this->user->id,
            'status' => 'Menunggu'
        ]);
        SuratMasuk::factory()->count(3)->create([
            'user_id' => $this->user->id,
            'status' => 'Diproses'
        ]);
        SuratMasuk::factory()->count(1)->create([
            'user_id' => $this->user->id,
            'status' => 'Selesai'
        ]);

        // Create surat keluar with different statuses
        SuratKeluar::factory()->count(2)->create([
            'user_id' => $this->user->id,
            'status' => 'Draft'
        ]);
        SuratKeluar::factory()->count(1)->create([
            'user_id' => $this->user->id,
            'status' => 'Dikirim'
        ]);

        $response = $this->actingAs($this->user)
            ->get(route('dashboard'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->where('suratMasukStats.total', 6)
                ->where('suratMasukStats.menunggu', 2)
                ->where('suratMasukStats.diproses', 3)
                ->where('suratMasukStats.selesai', 1)
                ->where('suratKeluarStats.total', 3)
                ->where('suratKeluarStats.draft', 2)
                ->where('suratKeluarStats.dikirim', 1)
        );
    }

    public function test_dashboard_shows_recent_letters(): void
    {
        // Create recent surat masuk
        SuratMasuk::factory()->count(7)->create(['user_id' => $this->user->id]);
        
        // Create recent surat keluar
        SuratKeluar::factory()->count(7)->create(['user_id' => $this->user->id]);

        $response = $this->actingAs($this->user)
            ->get(route('dashboard'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->has('recentSuratMasuk', 5) // Should only show 5 recent items
                ->has('recentSuratKeluar', 5) // Should only show 5 recent items
        );
    }

    public function test_dashboard_with_empty_data(): void
    {
        $response = $this->actingAs($this->user)
            ->get(route('dashboard'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->where('suratMasukStats.total', 0)
                ->where('suratKeluarStats.total', 0)
                ->has('recentSuratMasuk', 0)
                ->has('recentSuratKeluar', 0)
        );
    }

    public function test_dashboard_requires_authentication(): void
    {
        $response = $this->get(route('dashboard'));
        $response->assertRedirect(route('login'));
    }
}