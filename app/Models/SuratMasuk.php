<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * App\Models\SuratMasuk
 *
 * @property int $id
 * @property string $nomor_surat
 * @property \Illuminate\Support\Carbon $tanggal_terima
 * @property \Illuminate\Support\Carbon $tanggal_surat
 * @property string $pengirim
 * @property string $perihal
 * @property string|null $isi_ringkas
 * @property string|null $file_surat
 * @property string $status
 * @property string|null $disposisi
 * @property int $user_id
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \App\Models\User $user
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|SuratMasuk newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|SuratMasuk newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|SuratMasuk query()
 * @method static \Illuminate\Database\Eloquent\Builder|SuratMasuk whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratMasuk whereDisposisi($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratMasuk whereFileSurat($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratMasuk whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratMasuk whereIsiRingkas($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratMasuk whereNomorSurat($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratMasuk wherePengirim($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratMasuk wherePerihal($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratMasuk whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratMasuk whereTanggalSurat($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratMasuk whereTanggalTerima($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratMasuk whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratMasuk whereUserId($value)
 * @method static \Database\Factories\SuratMasukFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class SuratMasuk extends Model
{
    use HasFactory;

    /**
     * The table associated with the model.
     *
     * @var string
     */
    protected $table = 'surat_masuk';

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'nomor_surat',
        'tanggal_terima',
        'tanggal_surat',
        'pengirim',
        'perihal',
        'isi_ringkas',
        'file_surat',
        'status',
        'disposisi',
        'user_id',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'tanggal_terima' => 'date',
        'tanggal_surat' => 'date',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the user that owns the surat masuk.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Scope a query to only include letters with specific status.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @param  string  $status
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeStatus($query, $status)
    {
        return $query->where('status', $status);
    }

    /**
     * Scope a query to search letters.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @param  string  $search
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeSearch($query, $search)
    {
        return $query->where(function ($q) use ($search) {
            $q->where('nomor_surat', 'like', "%{$search}%")
                ->orWhere('pengirim', 'like', "%{$search}%")
                ->orWhere('perihal', 'like', "%{$search}%");
        });
    }
}