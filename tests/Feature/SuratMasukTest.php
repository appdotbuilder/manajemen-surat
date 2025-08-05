<?php

namespace Tests\Feature;

use App\Models\SuratMasuk;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class SuratMasukTest extends TestCase
{
    use RefreshDatabase;

    protected User $user;

    protected function setUp(): void
    {
        parent::setUp();
        $this->user = User::factory()->create();
    }

    public function test_can_view_surat_masuk_index(): void
    {
        $suratMasuk = SuratMasuk::factory()->create(['user_id' => $this->user->id]);

        $response = $this->actingAs($this->user)
            ->get(route('surat-masuk.index'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->component('surat-masuk/index')
                ->has('suratMasuk.data', 1)
        );
    }

    public function test_can_create_surat_masuk(): void
    {
        Storage::fake('public');

        $file = UploadedFile::fake()->create('test-document.pdf', 1000, 'application/pdf');

        $data = [
            'nomor_surat' => '001/TEST/2024',
            'tanggal_terima' => '2024-01-15',
            'tanggal_surat' => '2024-01-14',
            'pengirim' => 'Test Company',
            'perihal' => 'Test Subject',
            'isi_ringkas' => 'Test content summary',
            'status' => 'Menunggu',
            'disposisi' => 'Test disposition',
            'file_surat' => $file,
        ];

        $response = $this->actingAs($this->user)
            ->post(route('surat-masuk.store'), $data);

        $response->assertRedirect();
        
        $this->assertDatabaseHas('surat_masuk', [
            'nomor_surat' => '001/TEST/2024',
            'pengirim' => 'Test Company',
            'perihal' => 'Test Subject',
            'status' => 'Menunggu',
            'user_id' => $this->user->id,
        ]);

        Storage::disk('public')->assertExists('surat-masuk/' . $file->hashName());
    }

    public function test_can_view_surat_masuk_detail(): void
    {
        $suratMasuk = SuratMasuk::factory()->create(['user_id' => $this->user->id]);

        $response = $this->actingAs($this->user)
            ->get(route('surat-masuk.show', $suratMasuk));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->component('surat-masuk/show')
                ->has('suratMasuk')
                ->where('suratMasuk.id', $suratMasuk->id)
        );
    }

    public function test_can_update_surat_masuk(): void
    {
        $suratMasuk = SuratMasuk::factory()->create(['user_id' => $this->user->id]);

        $updateData = [
            'nomor_surat' => 'UPDATED/001/2024',
            'tanggal_terima' => $suratMasuk->tanggal_terima->format('Y-m-d'),
            'tanggal_surat' => $suratMasuk->tanggal_surat->format('Y-m-d'),
            'pengirim' => 'Updated Company',
            'perihal' => 'Updated Subject',
            'status' => 'Diproses',
        ];

        $response = $this->actingAs($this->user)
            ->put(route('surat-masuk.update', $suratMasuk), $updateData);

        $response->assertRedirect();
        
        $this->assertDatabaseHas('surat_masuk', [
            'id' => $suratMasuk->id,
            'nomor_surat' => 'UPDATED/001/2024',
            'pengirim' => 'Updated Company',
            'status' => 'Diproses',
        ]);
    }

    public function test_can_delete_surat_masuk(): void
    {
        $suratMasuk = SuratMasuk::factory()->create(['user_id' => $this->user->id]);

        $response = $this->actingAs($this->user)
            ->delete(route('surat-masuk.destroy', $suratMasuk));

        $response->assertRedirect(route('surat-masuk.index'));
        $this->assertDatabaseMissing('surat_masuk', ['id' => $suratMasuk->id]);
    }

    public function test_can_search_surat_masuk(): void
    {
        SuratMasuk::factory()->create([
            'user_id' => $this->user->id,
            'nomor_surat' => '001/SEARCH/2024',
            'pengirim' => 'Searchable Company',
        ]);

        SuratMasuk::factory()->create([
            'user_id' => $this->user->id,
            'nomor_surat' => '002/OTHER/2024',
            'pengirim' => 'Other Company',
        ]);

        $response = $this->actingAs($this->user)
            ->get(route('surat-masuk.index', ['search' => 'SEARCH']));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->has('suratMasuk.data', 1)
        );
    }

    public function test_can_filter_by_status(): void
    {
        SuratMasuk::factory()->create([
            'user_id' => $this->user->id,
            'status' => 'Menunggu',
        ]);

        SuratMasuk::factory()->create([
            'user_id' => $this->user->id,
            'status' => 'Selesai',
        ]);

        $response = $this->actingAs($this->user)
            ->get(route('surat-masuk.index', ['status' => 'Menunggu']));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->has('suratMasuk.data', 1)
        );
    }

    public function test_requires_authentication(): void
    {
        $response = $this->get(route('surat-masuk.index'));
        $response->assertRedirect(route('login'));
    }

    public function test_validates_required_fields(): void
    {
        $response = $this->actingAs($this->user)
            ->post(route('surat-masuk.store'), []);

        $response->assertSessionHasErrors([
            'nomor_surat',
            'tanggal_terima',
            'tanggal_surat',
            'pengirim',
            'perihal',
        ]);
    }
}