import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface SuratMasuk {
    id: number;
    nomor_surat: string;
    tanggal_terima: string;
    tanggal_surat: string;
    pengirim: string;
    perihal: string;
    status: string;
    disposisi?: string;
    created_at: string;
    user: {
        name: string;
    };
}

interface Filters {
    search?: string;
    status?: string;
    date_from?: string;
    date_to?: string;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface Props {
    suratMasuk: {
        data: SuratMasuk[];
        links: PaginationLink[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    filters: Filters;
    statusOptions: string[];
    [key: string]: unknown;
}

export default function SuratMasukIndex({ suratMasuk, filters, statusOptions }: Props) {
    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [statusFilter, setStatusFilter] = useState(filters.status || '');
    const [dateFrom, setDateFrom] = useState(filters.date_from || '');
    const [dateTo, setDateTo] = useState(filters.date_to || '');

    const handleSearch = () => {
        router.get(route('surat-masuk.index'), {
            search: searchTerm,
            status: statusFilter,
            date_from: dateFrom,
            date_to: dateTo,
        }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleReset = () => {
        setSearchTerm('');
        setStatusFilter('');
        setDateFrom('');
        setDateTo('');
        router.get(route('surat-masuk.index'));
    };

    const getStatusBadge = (status: string) => {
        const baseClasses = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
        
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

    return (
        <AppShell>
            <Head title="Surat Masuk" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">📨 Surat Masuk</h1>
                        <p className="mt-2 text-gray-600">
                            Kelola dan pantau surat masuk dengan mudah
                        </p>
                    </div>
                    <Link href="/surat-masuk/create">
                        <Button className="bg-blue-600 hover:bg-blue-700">
                            ➕ Tambah Surat Masuk
                        </Button>
                    </Link>
                </div>

                {/* Filters */}
                <Card>
                    <CardHeader>
                        <CardTitle>🔍 Filter & Pencarian</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div>
                                <Label htmlFor="search">Pencarian</Label>
                                <Input
                                    id="search"
                                    placeholder="Nomor surat, pengirim, perihal..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <div>
                                <Label htmlFor="status">Status</Label>
                                <select
                                    id="status"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                >
                                    <option value="">Semua Status</option>
                                    {statusOptions.map((status) => (
                                        <option key={status} value={status}>
                                            {status}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <Label htmlFor="date_from">Tanggal Dari</Label>
                                <Input
                                    id="date_from"
                                    type="date"
                                    value={dateFrom}
                                    onChange={(e) => setDateFrom(e.target.value)}
                                />
                            </div>
                            <div>
                                <Label htmlFor="date_to">Tanggal Sampai</Label>
                                <Input
                                    id="date_to"
                                    type="date"
                                    value={dateTo}
                                    onChange={(e) => setDateTo(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="flex gap-2 mt-4">
                            <Button onClick={handleSearch}>
                                🔍 Cari
                            </Button>
                            <Button variant="outline" onClick={handleReset}>
                                🔄 Reset
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Results */}
                <Card>
                    <CardHeader>
                        <CardTitle>
                            📋 Daftar Surat Masuk ({suratMasuk.total} surat)
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {suratMasuk.data.length > 0 ? (
                            <div className="space-y-4">
                                {suratMasuk.data.map((surat) => (
                                    <div key={surat.id} className="border rounded-lg p-4 hover:bg-gray-50">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <h3 className="font-semibold text-lg">
                                                        {surat.nomor_surat}
                                                    </h3>
                                                    <span className={getStatusBadge(surat.status)}>
                                                        {surat.status}
                                                    </span>
                                                </div>
                                                <p className="text-gray-900 mb-1">
                                                    <strong>Perihal:</strong> {surat.perihal}
                                                </p>
                                                <p className="text-gray-600 mb-1">
                                                    <strong>Pengirim:</strong> {surat.pengirim}
                                                </p>
                                                <div className="flex gap-4 text-sm text-gray-500">
                                                    <span>
                                                        <strong>Tgl Surat:</strong> {formatDate(surat.tanggal_surat)}
                                                    </span>
                                                    <span>
                                                        <strong>Tgl Terima:</strong> {formatDate(surat.tanggal_terima)}
                                                    </span>
                                                </div>
                                                {surat.disposisi && (
                                                    <p className="text-sm text-blue-600 mt-2">
                                                        <strong>Disposisi:</strong> {surat.disposisi}
                                                    </p>
                                                )}
                                            </div>
                                            <div className="flex gap-2 ml-4">
                                                <Link href={`/surat-masuk/${surat.id}`}>
                                                    <Button variant="outline" size="sm">
                                                        👁️ Lihat
                                                    </Button>
                                                </Link>
                                                <Link href={`/surat-masuk/${surat.id}/edit`}>
                                                    <Button variant="outline" size="sm">
                                                        ✏️ Edit
                                                    </Button>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <div className="text-6xl mb-4">📪</div>
                                <h3 className="text-lg font-medium text-gray-900 mb-2">
                                    Tidak ada surat masuk
                                </h3>
                                <p className="text-gray-500 mb-4">
                                    Belum ada surat masuk yang sesuai dengan filter yang Anda pilih.
                                </p>
                                <Link href="/surat-masuk/create">
                                    <Button>
                                        ➕ Tambah Surat Masuk Pertama
                                    </Button>
                                </Link>
                            </div>
                        )}

                        {/* Pagination */}
                        {suratMasuk.last_page > 1 && (
                            <div className="flex items-center justify-between mt-6">
                                <div className="text-sm text-gray-500">
                                    Menampilkan {((suratMasuk.current_page - 1) * suratMasuk.per_page) + 1} - {Math.min(suratMasuk.current_page * suratMasuk.per_page, suratMasuk.total)} dari {suratMasuk.total} surat
                                </div>
                                <div className="flex gap-2">
                                    {suratMasuk.links.map((link, index) => (
                                        <Button
                                            key={index}
                                            variant={link.active ? "default" : "outline"}
                                            size="sm"
                                            disabled={!link.url}
                                            onClick={() => link.url && router.get(link.url)}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppShell>
    );
}