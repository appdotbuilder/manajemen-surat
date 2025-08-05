<?php

namespace Tests\Feature;

use App\Models\SuratKeluar;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class SuratKeluarTest extends TestCase
{
    use RefreshDatabase;

    protected User $user;

    protected function setUp(): void
    {
        parent::setUp();
        $this->user = User::factory()->create();
    }

    public function test_can_view_surat_keluar_index(): void
    {
        $suratKeluar = SuratKeluar::factory()->create(['user_id' => $this->user->id]);

        $response = $this->actingAs($this->user)
            ->get(route('surat-keluar.index'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->component('surat-keluar/index')
                ->has('suratKeluar.data', 1)
        );
    }

    public function test_can_create_surat_keluar(): void
    {
        Storage::fake('public');

        $file = UploadedFile::fake()->create('test-document.pdf', 1000, 'application/pdf');

        $data = [
            'nomor_surat' => '001/OUT/2024',
            'tanggal_surat' => '2024-01-15',
            'tujuan' => 'Test Company',
            'perihal' => 'Test Subject',
            'isi_ringkas' => 'Test content summary',
            'status' => 'Draft',
            'keterangan' => 'Test notes',
            'file_surat' => $file,
        ];

        $response = $this->actingAs($this->user)
            ->post(route('surat-keluar.store'), $data);

        $response->assertRedirect();
        
        $this->assertDatabaseHas('surat_keluar', [
            'nomor_surat' => '001/OUT/2024',
            'tujuan' => 'Test Company',
            'perihal' => 'Test Subject',
            'status' => 'Draft',
            'user_id' => $this->user->id,
        ]);

        Storage::disk('public')->assertExists('surat-keluar/' . $file->hashName());
    }

    public function test_can_view_surat_keluar_detail(): void
    {
        $suratKeluar = SuratKeluar::factory()->create(['user_id' => $this->user->id]);

        $response = $this->actingAs($this->user)
            ->get(route('surat-keluar.show', $suratKeluar));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->component('surat-keluar/show')
                ->has('suratKeluar')
                ->where('suratKeluar.id', $suratKeluar->id)
        );
    }

    public function test_can_update_surat_keluar(): void
    {
        $suratKeluar = SuratKeluar::factory()->create(['user_id' => $this->user->id]);

        $updateData = [
            'nomor_surat' => 'UPDATED/OUT/2024',
            'tanggal_surat' => $suratKeluar->tanggal_surat->format('Y-m-d'),
            'tujuan' => 'Updated Company',
            'perihal' => 'Updated Subject',
            'status' => 'Dikirim',
        ];

        $response = $this->actingAs($this->user)
            ->put(route('surat-keluar.update', $suratKeluar), $updateData);

        $response->assertRedirect();
        
        $this->assertDatabaseHas('surat_keluar', [
            'id' => $suratKeluar->id,
            'nomor_surat' => 'UPDATED/OUT/2024',
            'tujuan' => 'Updated Company',
            'status' => 'Dikirim',
        ]);
    }

    public function test_can_delete_surat_keluar(): void
    {
        $suratKeluar = SuratKeluar::factory()->create(['user_id' => $this->user->id]);

        $response = $this->actingAs($this->user)
            ->delete(route('surat-keluar.destroy', $suratKeluar));

        $response->assertRedirect(route('surat-keluar.index'));
        $this->assertDatabaseMissing('surat_keluar', ['id' => $suratKeluar->id]);
    }

    public function test_can_search_surat_keluar(): void
    {
        SuratKeluar::factory()->create([
            'user_id' => $this->user->id,
            'nomor_surat' => '001/SEARCH/2024',
            'tujuan' => 'Searchable Company',
        ]);

        SuratKeluar::factory()->create([
            'user_id' => $this->user->id,
            'nomor_surat' => '002/OTHER/2024',
            'tujuan' => 'Other Company',
        ]);

        $response = $this->actingAs($this->user)
            ->get(route('surat-keluar.index', ['search' => 'SEARCH']));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->has('suratKeluar.data', 1)
        );
    }

    public function test_can_filter_by_status(): void
    {
        SuratKeluar::factory()->create([
            'user_id' => $this->user->id,
            'status' => 'Draft',
        ]);

        SuratKeluar::factory()->create([
            'user_id' => $this->user->id,
            'status' => 'Dikirim',
        ]);

        $response = $this->actingAs($this->user)
            ->get(route('surat-keluar.index', ['status' => 'Draft']));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->has('suratKeluar.data', 1)
        );
    }

    public function test_requires_authentication(): void
    {
        $response = $this->get(route('surat-keluar.index'));
        $response->assertRedirect(route('login'));
    }

    public function test_validates_required_fields(): void
    {
        $response = $this->actingAs($this->user)
            ->post(route('surat-keluar.store'), []);

        $response->assertSessionHasErrors([
            'nomor_surat',
            'tanggal_surat',
            'tujuan',
            'perihal',
        ]);
    }
}