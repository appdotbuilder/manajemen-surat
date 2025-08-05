<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * App\Models\SuratKeluar
 *
 * @property int $id
 * @property string $nomor_surat
 * @property \Illuminate\Support\Carbon $tanggal_surat
 * @property string $tujuan
 * @property string $perihal
 * @property string|null $isi_ringkas
 * @property string|null $file_surat
 * @property string $status
 * @property string|null $keterangan
 * @property int $user_id
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \App\Models\User $user
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|SuratKeluar newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|SuratKeluar newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|SuratKeluar query()
 * @method static \Illuminate\Database\Eloquent\Builder|SuratKeluar whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratKeluar whereFileSurat($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratKeluar whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratKeluar whereIsiRingkas($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratKeluar whereKeterangan($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratKeluar whereNomorSurat($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratKeluar wherePerihal($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratKeluar whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratKeluar whereTanggalSurat($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratKeluar whereTujuan($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratKeluar whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SuratKeluar whereUserId($value)
 * @method static \Database\Factories\SuratKeluarFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class SuratKeluar extends Model
{
    use HasFactory;

    /**
     * The table associated with the model.
     *
     * @var string
     */
    protected $table = 'surat_keluar';

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'nomor_surat',
        'tanggal_surat',
        'tujuan',
        'perihal',
        'isi_ringkas',
        'file_surat',
        'status',
        'keterangan',
        'user_id',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'tanggal_surat' => 'date',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the user that owns the surat keluar.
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
                ->orWhere('tujuan', 'like', "%{$search}%")
                ->orWhere('perihal', 'like', "%{$search}%");
        });
    }
}