<?php

namespace App\Http\Controllers;

use App\Models\SuratKeluar;
use App\Models\SuratMasuk;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Display the dashboard with statistics.
     */
    public function index()
    {
        // Get statistics for surat masuk
        $suratMasukStats = [
            'total' => SuratMasuk::count(),
            'menunggu' => SuratMasuk::where('status', 'Menunggu')->count(),
            'diproses' => SuratMasuk::where('status', 'Diproses')->count(),
            'selesai' => SuratMasuk::where('status', 'Selesai')->count(),
        ];

        // Get statistics for surat keluar
        $suratKeluarStats = [
            'total' => SuratKeluar::count(),
            'draft' => SuratKeluar::where('status', 'Draft')->count(),
            'dikirim' => SuratKeluar::where('status', 'Dikirim')->count(),
            'arsip' => SuratKeluar::where('status', 'Arsip')->count(),
        ];

        // Get recent letters
        $recentSuratMasuk = SuratMasuk::with('user')
            ->latest()
            ->take(5)
            ->get();

        $recentSuratKeluar = SuratKeluar::with('user')
            ->latest()
            ->take(5)
            ->get();

        return Inertia::render('dashboard', [
            'suratMasukStats' => $suratMasukStats,
            'suratKeluarStats' => $suratKeluarStats,
            'recentSuratMasuk' => $recentSuratMasuk,
            'recentSuratKeluar' => $recentSuratKeluar,
        ]);
    }
}