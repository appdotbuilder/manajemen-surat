import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface SuratMasuk {
    id: number;
    nomor_surat: string;
    tanggal_terima: string;
    tanggal_surat: string;
    pengirim: string;
    perihal: string;
    isi_ringkas?: string;
    file_surat?: string;
    status: string;
    disposisi?: string;
    created_at: string;
    updated_at: string;
    user: {
        name: string;
    };
}

interface Props {
    suratMasuk: SuratMasuk;
    [key: string]: unknown;
}

export default function ShowSuratMasuk({ suratMasuk }: Props) {
    const getStatusBadge = (status: string) => {
        const baseClasses = "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium";
        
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
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const handleDelete = () => {
        if (confirm('Apakah Anda yakin ingin menghapus surat ini?')) {
            router.delete(route('surat-masuk.destroy', suratMasuk.id));
        }
    };

    return (
        <AppShell>
            <Head title={`Detail Surat - ${suratMasuk.nomor_surat}`} />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">📨 Detail Surat Masuk</h1>
                        <p className="mt-2 text-gray-600">
                            {suratMasuk.nomor_surat}
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Link href="/surat-masuk">
                            <Button variant="outline">
                                ← Kembali
                            </Button>
                        </Link>
                        <Link href={`/surat-masuk/${suratMasuk.id}/edit`}>
                            <Button>
                                ✏️ Edit
                            </Button>
                        </Link>
                        <Button variant="destructive" onClick={handleDelete}>
                            🗑️ Hapus
                        </Button>
                    </div>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column - Main Details */}
                    <div className="lg:col-span-2 space-y-6">
                        <Card>
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <CardTitle>📄 Informasi Surat</CardTitle>
                                    <span className={getStatusBadge(suratMasuk.status)}>
                                        {suratMasuk.status}
                                    </span>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <h4 className="font-medium text-gray-900">Nomor Surat</h4>
                                        <p className="text-gray-600">{suratMasuk.nomor_surat}</p>
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-gray-900">Pengirim</h4>
                                        <p className="text-gray-600">{suratMasuk.pengirim}</p>
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-gray-900">Tanggal Surat</h4>
                                        <p className="text-gray-600">{formatDate(suratMasuk.tanggal_surat)}</p>
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-gray-900">Tanggal Terima</h4>
                                        <p className="text-gray-600">{formatDate(suratMasuk.tanggal_terima)}</p>
                                    </div>
                                </div>
                                
                                <div>
                                    <h4 className="font-medium text-gray-900 mb-2">Perihal</h4>
                                    <p className="text-gray-600 p-3 bg-gray-50 rounded-lg">
                                        {suratMasuk.perihal}
                                    </p>
                                </div>

                                {suratMasuk.isi_ringkas && (
                                    <div>
                                        <h4 className="font-medium text-gray-900 mb-2">Isi Ringkas</h4>
                                        <p className="text-gray-600 p-3 bg-gray-50 rounded-lg">
                                            {suratMasuk.isi_ringkas}
                                        </p>
                                    </div>
                                )}

                                {suratMasuk.disposisi && (
                                    <div>
                                        <h4 className="font-medium text-gray-900 mb-2">Disposisi</h4>
                                        <p className="text-blue-600 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                                            {suratMasuk.disposisi}
                                        </p>
                                    </div>
                                )}

                                {suratMasuk.file_surat && (
                                    <div>
                                        <h4 className="font-medium text-gray-900 mb-2">File Surat</h4>
                                        <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                                            <span className="text-2xl">📎</span>
                                            <div>
                                                <p className="text-sm text-gray-600">File terlampir</p>
                                                <a
                                                    href={`/storage/${suratMasuk.file_surat}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-blue-600 hover:text-blue-800 text-sm underline"
                                                >
                                                    Lihat File
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column - Metadata */}
                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>ℹ️ Informasi Sistem</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <h4 className="font-medium text-gray-900">Status</h4>
                                    <span className={getStatusBadge(suratMasuk.status)}>
                                        {suratMasuk.status}
                                    </span>
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900">Dibuat Oleh</h4>
                                    <p className="text-gray-600">{suratMasuk.user.name}</p>
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900">Tanggal Dibuat</h4>
                                    <p className="text-gray-600">{formatDate(suratMasuk.created_at)}</p>
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900">Terakhir Diperbarui</h4>
                                    <p className="text-gray-600">{formatDate(suratMasuk.updated_at)}</p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Quick Actions */}
                        <Card>
                            <CardHeader>
                                <CardTitle>⚡ Aksi Cepat</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <Link href={`/surat-masuk/${suratMasuk.id}/edit`} className="block">
                                    <Button className="w-full" variant="outline">
                                        ✏️ Edit Surat
                                    </Button>
                                </Link>
                                {suratMasuk.file_surat && (
                                    <a
                                        href={`/storage/${suratMasuk.file_surat}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block"
                                    >
                                        <Button className="w-full" variant="outline">
                                            📄 Lihat File
                                        </Button>
                                    </a>
                                )}
                                <Button
                                    className="w-full"
                                    variant="destructive"
                                    onClick={handleDelete}
                                >
                                    🗑️ Hapus Surat
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}