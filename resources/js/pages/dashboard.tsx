import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface SuratMasukStats {
    total: number;
    menunggu: number;
    diproses: number;
    selesai: number;
}

interface SuratKeluarStats {
    total: number;
    draft: number;
    dikirim: number;
    arsip: number;
}

interface RecentSurat {
    id: number;
    nomor_surat: string;
    perihal: string;
    status: string;
    created_at: string;
    pengirim?: string;
    tujuan?: string;
    user: {
        name: string;
    };
}

interface Props {
    suratMasukStats: SuratMasukStats;
    suratKeluarStats: SuratKeluarStats;
    recentSuratMasuk: RecentSurat[];
    recentSuratKeluar: RecentSurat[];
    [key: string]: unknown;
}

export default function Dashboard({ 
    suratMasukStats, 
    suratKeluarStats, 
    recentSuratMasuk, 
    recentSuratKeluar 
}: Props) {
    const getStatusBadge = (status: string, type: 'masuk' | 'keluar') => {
        const baseClasses = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
        
        if (type === 'masuk') {
            switch (status) {
                case 'Menunggu':
                    return `${baseClasses} bg-yellow-100 text-yellow-800`;
                case 'Diproses':
                    return `${baseClasses} bg-blue-100 text-blue-800`;
                case 'Selesai':
                    return `${baseClasses} bg-green-100 text-green-800`;
                default:
                    return `${baseClasses} bg-gray-100 text-gray-800`;
            }
        } else {
            switch (status) {
                case 'Draft':
                    return `${baseClasses} bg-gray-100 text-gray-800`;
                case 'Dikirim':
                    return `${baseClasses} bg-blue-100 text-blue-800`;
                case 'Arsip':
                    return `${baseClasses} bg-green-100 text-green-800`;
                default:
                    return `${baseClasses} bg-gray-100 text-gray-800`;
            }
        }
    };

    return (
        <AppShell>
            <Head title="Dashboard" />
            
            <div className="space-y-8">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">📊 Dashboard</h1>
                    <p className="mt-2 text-gray-600">
                        Ringkasan aktivitas dan statistik sistem manajemen surat
                    </p>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-wrap gap-4">
                    <Link href="/surat-masuk/create">
                        <Button className="bg-blue-600 hover:bg-blue-700">
                            📨 Tambah Surat Masuk
                        </Button>
                    </Link>
                    <Link href="/surat-keluar/create">
                        <Button className="bg-green-600 hover:bg-green-700">
                            📤 Tambah Surat Keluar
                        </Button>
                    </Link>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Surat Masuk Total */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Total Surat Masuk
                            </CardTitle>
                            <div className="text-2xl">📨</div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{suratMasukStats.total}</div>
                            <p className="text-xs text-muted-foreground">
                                Semua surat masuk
                            </p>
                        </CardContent>
                    </Card>

                    {/* Surat Keluar Total */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Total Surat Keluar
                            </CardTitle>
                            <div className="text-2xl">📤</div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{suratKeluarStats.total}</div>
                            <p className="text-xs text-muted-foreground">
                                Semua surat keluar
                            </p>
                        </CardContent>
                    </Card>

                    {/* Surat Menunggu */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Menunggu Proses
                            </CardTitle>
                            <div className="text-2xl">⏳</div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{suratMasukStats.menunggu}</div>
                            <p className="text-xs text-muted-foreground">
                                Surat masuk menunggu
                            </p>
                        </CardContent>
                    </Card>

                    {/* Surat Draft */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Draft Surat
                            </CardTitle>
                            <div className="text-2xl">📝</div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{suratKeluarStats.draft}</div>
                            <p className="text-xs text-muted-foreground">
                                Surat keluar draft
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Detailed Statistics */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Surat Masuk Statistics */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                📨 Statistik Surat Masuk
                            </CardTitle>
                            <CardDescription>
                                Breakdown status surat masuk
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-sm">Menunggu</span>
                                <div className="flex items-center gap-2">
                                    <div className="w-32 bg-gray-200 rounded-full h-2">
                                        <div 
                                            className="bg-yellow-500 h-2 rounded-full" 
                                            style={{ 
                                                width: `${suratMasukStats.total > 0 ? (suratMasukStats.menunggu / suratMasukStats.total) * 100 : 0}%` 
                                            }}
                                        ></div>
                                    </div>
                                    <span className="text-sm font-medium">{suratMasukStats.menunggu}</span>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm">Diproses</span>
                                <div className="flex items-center gap-2">
                                    <div className="w-32 bg-gray-200 rounded-full h-2">
                                        <div 
                                            className="bg-blue-500 h-2 rounded-full" 
                                            style={{ 
                                                width: `${suratMasukStats.total > 0 ? (suratMasukStats.diproses / suratMasukStats.total) * 100 : 0}%` 
                                            }}
                                        ></div>
                                    </div>
                                    <span className="text-sm font-medium">{suratMasukStats.diproses}</span>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm">Selesai</span>
                                <div className="flex items-center gap-2">
                                    <div className="w-32 bg-gray-200 rounded-full h-2">
                                        <div 
                                            className="bg-green-500 h-2 rounded-full" 
                                            style={{ 
                                                width: `${suratMasukStats.total > 0 ? (suratMasukStats.selesai / suratMasukStats.total) * 100 : 0}%` 
                                            }}
                                        ></div>
                                    </div>
                                    <span className="text-sm font-medium">{suratMasukStats.selesai}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Surat Keluar Statistics */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                📤 Statistik Surat Keluar
                            </CardTitle>
                            <CardDescription>
                                Breakdown status surat keluar
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-sm">Draft</span>
                                <div className="flex items-center gap-2">
                                    <div className="w-32 bg-gray-200 rounded-full h-2">
                                        <div 
                                            className="bg-gray-500 h-2 rounded-full" 
                                            style={{ 
                                                width: `${suratKeluarStats.total > 0 ? (suratKeluarStats.draft / suratKeluarStats.total) * 100 : 0}%` 
                                            }}
                                        ></div>
                                    </div>
                                    <span className="text-sm font-medium">{suratKeluarStats.draft}</span>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm">Dikirim</span>
                                <div className="flex items-center gap-2">
                                    <div className="w-32 bg-gray-200 rounded-full h-2">
                                        <div 
                                            className="bg-blue-500 h-2 rounded-full" 
                                            style={{ 
                                                width: `${suratKeluarStats.total > 0 ? (suratKeluarStats.dikirim / suratKeluarStats.total) * 100 : 0}%` 
                                            }}
                                        ></div>
                                    </div>
                                    <span className="text-sm font-medium">{suratKeluarStats.dikirim}</span>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm">Arsip</span>
                                <div className="flex items-center gap-2">
                                    <div className="w-32 bg-gray-200 rounded-full h-2">
                                        <div 
                                            className="bg-green-500 h-2 rounded-full" 
                                            style={{ 
                                                width: `${suratKeluarStats.total > 0 ? (suratKeluarStats.arsip / suratKeluarStats.total) * 100 : 0}%` 
                                            }}
                                        ></div>
                                    </div>
                                    <span className="text-sm font-medium">{suratKeluarStats.arsip}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Recent Activities */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Recent Surat Masuk */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="flex items-center gap-2">
                                    📨 Surat Masuk Terbaru
                                </CardTitle>
                                <CardDescription>
                                    5 surat masuk terbaru
                                </CardDescription>
                            </div>
                            <Link href="/surat-masuk">
                                <Button variant="outline" size="sm">
                                    Lihat Semua
                                </Button>
                            </Link>
                        </CardHeader>
                        <CardContent>
                            {recentSuratMasuk.length > 0 ? (
                                <div className="space-y-4">
                                    {recentSuratMasuk.map((surat) => (
                                        <div key={surat.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-gray-900 truncate">
                                                    {surat.nomor_surat}
                                                </p>
                                                <p className="text-sm text-gray-500 truncate">
                                                    {surat.perihal}
                                                </p>
                                                <p className="text-xs text-gray-400">
                                                    {surat.pengirim}
                                                </p>
                                            </div>
                                            <div className="ml-4 flex-shrink-0">
                                                <span className={getStatusBadge(surat.status, 'masuk')}>
                                                    {surat.status}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-500 text-center py-4">
                                    Belum ada surat masuk
                                </p>
                            )}
                        </CardContent>
                    </Card>

                    {/* Recent Surat Keluar */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="flex items-center gap-2">
                                    📤 Surat Keluar Terbaru
                                </CardTitle>
                                <CardDescription>
                                    5 surat keluar terbaru
                                </CardDescription>
                            </div>
                            <Link href="/surat-keluar">
                                <Button variant="outline" size="sm">
                                    Lihat Semua
                                </Button>
                            </Link>
                        </CardHeader>
                        <CardContent>
                            {recentSuratKeluar.length > 0 ? (
                                <div className="space-y-4">
                                    {recentSuratKeluar.map((surat) => (
                                        <div key={surat.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-gray-900 truncate">
                                                    {surat.nomor_surat}
                                                </p>
                                                <p className="text-sm text-gray-500 truncate">
                                                    {surat.perihal}
                                                </p>
                                                <p className="text-xs text-gray-400">
                                                    {surat.tujuan}
                                                </p>
                                            </div>
                                            <div className="ml-4 flex-shrink-0">
                                                <span className={getStatusBadge(surat.status, 'keluar')}>
                                                    {surat.status}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-500 text-center py-4">
                                    Belum ada surat keluar
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppShell>
    );
}