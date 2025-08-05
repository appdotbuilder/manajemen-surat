import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface Props {
    [key: string]: unknown;
}

// eslint-disable-next-line no-empty-pattern
export default function CreateSuratMasuk({}: Props) {
    const [formData, setFormData] = useState({
        nomor_surat: '',
        tanggal_terima: '',
        tanggal_surat: '',
        pengirim: '',
        perihal: '',
        isi_ringkas: '',
        status: 'Menunggu',
        disposisi: '',
    });
    
    const [file, setFile] = useState<File | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});

        const data = new FormData();
        Object.entries(formData).forEach(([key, value]) => {
            data.append(key, value);
        });

        if (file) {
            data.append('file_surat', file);
        }

        router.post(route('surat-masuk.store'), data, {
            onError: (errors) => {
                setErrors(errors);
                setLoading(false);
            },
            onSuccess: () => {
                setLoading(false);
            },
        });
    };

    return (
        <AppShell>
            <Head title="Tambah Surat Masuk" />
            
            <div className="space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">📨 Tambah Surat Masuk</h1>
                    <p className="mt-2 text-gray-600">
                        Tambahkan surat masuk baru ke dalam sistem
                    </p>
                </div>

                {/* Form */}
                <Card>
                    <CardHeader>
                        <CardTitle>📝 Form Surat Masuk</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Nomor Surat */}
                                <div>
                                    <Label htmlFor="nomor_surat">
                                        Nomor Surat <span className="text-red-500">*</span>
                                    </Label>
                                    <Input
                                        id="nomor_surat"
                                        name="nomor_surat"
                                        value={formData.nomor_surat}
                                        onChange={handleInputChange}
                                        placeholder="Contoh: 001/DIR/2024"
                                        className={errors.nomor_surat ? 'border-red-500' : ''}
                                    />
                                    {errors.nomor_surat && (
                                        <p className="mt-1 text-sm text-red-500">
                                            {errors.nomor_surat}
                                        </p>
                                    )}
                                </div>

                                {/* Status */}
                                <div>
                                    <Label htmlFor="status">Status</Label>
                                    <select
                                        id="status"
                                        name="status"
                                        value={formData.status}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="Menunggu">Menunggu</option>
                                        <option value="Diproses">Diproses</option>
                                        <option value="Selesai">Selesai</option>
                                    </select>
                                </div>

                                {/* Tanggal Surat */}
                                <div>
                                    <Label htmlFor="tanggal_surat">
                                        Tanggal Surat <span className="text-red-500">*</span>
                                    </Label>
                                    <Input
                                        id="tanggal_surat"
                                        name="tanggal_surat"
                                        type="date"
                                        value={formData.tanggal_surat}
                                        onChange={handleInputChange}
                                        className={errors.tanggal_surat ? 'border-red-500' : ''}
                                    />
                                    {errors.tanggal_surat && (
                                        <p className="mt-1 text-sm text-red-500">
                                            {errors.tanggal_surat}
                                        </p>
                                    )}
                                </div>

                                {/* Tanggal Terima */}
                                <div>
                                    <Label htmlFor="tanggal_terima">
                                        Tanggal Terima <span className="text-red-500">*</span>
                                    </Label>
                                    <Input
                                        id="tanggal_terima"
                                        name="tanggal_terima"
                                        type="date"
                                        value={formData.tanggal_terima}
                                        onChange={handleInputChange}
                                        className={errors.tanggal_terima ? 'border-red-500' : ''}
                                    />
                                    {errors.tanggal_terima && (
                                        <p className="mt-1 text-sm text-red-500">
                                            {errors.tanggal_terima}
                                        </p>
                                    )}
                                </div>

                                {/* Pengirim */}
                                <div>
                                    <Label htmlFor="pengirim">
                                        Pengirim <span className="text-red-500">*</span>
                                    </Label>
                                    <Input
                                        id="pengirim"
                                        name="pengirim"
                                        value={formData.pengirim}
                                        onChange={handleInputChange}
                                        placeholder="Nama instansi/organisasi pengirim"
                                        className={errors.pengirim ? 'border-red-500' : ''}
                                    />
                                    {errors.pengirim && (
                                        <p className="mt-1 text-sm text-red-500">
                                            {errors.pengirim}
                                        </p>
                                    )}
                                </div>

                                {/* File Surat */}
                                <div>
                                    <Label htmlFor="file_surat">
                                        File Surat (PDF, DOC, DOCX - Max 2MB)
                                    </Label>
                                    <Input
                                        id="file_surat"
                                        name="file_surat"
                                        type="file"
                                        accept=".pdf,.doc,.docx"
                                        onChange={handleFileChange}
                                        className={errors.file_surat ? 'border-red-500' : ''}
                                    />
                                    {errors.file_surat && (
                                        <p className="mt-1 text-sm text-red-500">
                                            {errors.file_surat}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Perihal */}
                            <div>
                                <Label htmlFor="perihal">
                                    Perihal <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                    id="perihal"
                                    name="perihal"
                                    value={formData.perihal}
                                    onChange={handleInputChange}
                                    placeholder="Masukkan perihal surat"
                                    className={errors.perihal ? 'border-red-500' : ''}
                                />
                                {errors.perihal && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.perihal}
                                    </p>
                                )}
                            </div>

                            {/* Isi Ringkas */}
                            <div>
                                <Label htmlFor="isi_ringkas">Isi Ringkas</Label>
                                <textarea
                                    id="isi_ringkas"
                                    name="isi_ringkas"
                                    rows={4}
                                    value={formData.isi_ringkas}
                                    onChange={handleInputChange}
                                    placeholder="Ringkasan isi surat (opsional)"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            {/* Disposisi */}
                            <div>
                                <Label htmlFor="disposisi">Disposisi</Label>
                                <textarea
                                    id="disposisi"
                                    name="disposisi"
                                    rows={3}
                                    value={formData.disposisi}
                                    onChange={handleInputChange}
                                    placeholder="Catatan disposisi (opsional)"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            {/* Actions */}
                            <div className="flex gap-4 pt-6 border-t">
                                <Button
                                    type="submit"
                                    disabled={loading}
                                    className="bg-blue-600 hover:bg-blue-700"
                                >
                                    {loading ? '⏳ Menyimpan...' : '💾 Simpan'}
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => router.get(route('surat-masuk.index'))}
                                >
                                    ❌ Batal
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppShell>
    );
}