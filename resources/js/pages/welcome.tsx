import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

interface Props {
    canLogin: boolean;
    canRegister: boolean;
    laravelVersion?: string;
    phpVersion?: string;
    [key: string]: unknown;
}

export default function Welcome({ canLogin, canRegister }: Props) {
    return (
        <>
            <Head title="Sistem Manajemen Surat" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
                {/* Header */}
                <div className="relative">
                    <div className="absolute inset-x-0 top-0">
                        <div className="mx-auto max-w-7xl px-6 pt-6">
                            <nav className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                    <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                                        <span className="text-white font-bold text-lg">📧</span>
                                    </div>
                                    <span className="text-xl font-bold text-gray-900">
                                        Sistem Manajemen Surat
                                    </span>
                                </div>
                                {canLogin && (
                                    <div className="flex items-center space-x-4">
                                        <Link
                                            href="/login"
                                            className="text-gray-600 hover:text-gray-900 font-medium"
                                        >
                                            Masuk
                                        </Link>
                                        {canRegister && (
                                            <Link href="/register">
                                                <Button>
                                                    Daftar
                                                </Button>
                                            </Link>
                                        )}
                                    </div>
                                )}
                            </nav>
                        </div>
                    </div>
                </div>

                {/* Hero Section */}
                <div className="relative px-6 pt-32 pb-16">
                    <div className="mx-auto max-w-7xl">
                        <div className="text-center">
                            <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                                📧 Sistem Manajemen Surat
                            </h1>
                            <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
                                Kelola surat masuk dan surat keluar dengan mudah dan efisien. 
                                Dilengkapi dengan fitur disposisi, tracking status, dan dashboard analitik.
                            </p>
                            <div className="mt-10 flex items-center justify-center gap-x-6">
                                {canLogin ? (
                                    <>
                                        <Link href="/login">
                                            <Button size="lg" className="px-8">
                                                🚀 Mulai Sekarang
                                            </Button>
                                        </Link>
                                        <Link
                                            href="#features"
                                            className="text-sm font-semibold leading-6 text-gray-900 hover:text-indigo-600"
                                        >
                                            Pelajari fitur <span aria-hidden="true">→</span>
                                        </Link>
                                    </>
                                ) : (
                                    <Link href="/dashboard">
                                        <Button size="lg" className="px-8">
                                            🏠 Dashboard
                                        </Button>
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Features Section */}
                <div id="features" className="py-16 bg-white">
                    <div className="mx-auto max-w-7xl px-6">
                        <div className="text-center">
                            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                                🎯 Fitur Unggulan
                            </h2>
                            <p className="mt-4 text-lg text-gray-600">
                                Semua yang Anda butuhkan untuk mengelola surat dengan efektif
                            </p>
                        </div>

                        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {/* Feature 1 */}
                            <div className="relative p-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl">
                                <div className="text-4xl mb-4">📨</div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    Surat Masuk
                                </h3>
                                <p className="text-gray-600">
                                    Kelola surat masuk dengan sistem disposisi dan tracking status 
                                    (Menunggu, Diproses, Selesai)
                                </p>
                            </div>

                            {/* Feature 2 */}
                            <div className="relative p-8 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl">
                                <div className="text-4xl mb-4">📤</div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    Surat Keluar
                                </h3>
                                <p className="text-gray-600">
                                    Buat dan kelola surat keluar dengan status Draft, Dikirim, 
                                    dan Arsip
                                </p>
                            </div>

                            {/* Feature 3 */}
                            <div className="relative p-8 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl">
                                <div className="text-4xl mb-4">📊</div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    Dashboard Analitik
                                </h3>
                                <p className="text-gray-600">
                                    Lihat statistik lengkap dan ringkasan aktivitas surat 
                                    secara real-time
                                </p>
                            </div>

                            {/* Feature 4 */}
                            <div className="relative p-8 bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl">
                                <div className="text-4xl mb-4">🔍</div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    Pencarian & Filter
                                </h3>
                                <p className="text-gray-600">
                                    Cari surat berdasarkan nomor, pengirim, perihal, atau 
                                    filter berdasarkan status dan tanggal
                                </p>
                            </div>

                            {/* Feature 5 */}
                            <div className="relative p-8 bg-gradient-to-br from-red-50 to-red-100 rounded-2xl">
                                <div className="text-4xl mb-4">📁</div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    Upload File
                                </h3>
                                <p className="text-gray-600">
                                    Upload dan kelola file surat dalam format PDF, DOC, 
                                    atau DOCX dengan aman
                                </p>
                            </div>

                            {/* Feature 6 */}
                            <div className="relative p-8 bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl">
                                <div className="text-4xl mb-4">🔐</div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    Keamanan Data
                                </h3>
                                <p className="text-gray-600">
                                    Sistem autentikasi yang aman dengan manajemen user 
                                    dan kontrol akses
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="bg-indigo-600 py-16">
                    <div className="mx-auto max-w-7xl px-6 text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            ✨ Siap untuk memulai?
                        </h2>
                        <p className="mt-4 text-lg text-indigo-200">
                            Bergabunglah dengan ribuan organisasi yang telah mempercayai sistem kami
                        </p>
                        <div className="mt-8">
                            {canLogin ? (
                                <Link href="/register">
                                    <Button 
                                        size="lg" 
                                        variant="secondary"
                                        className="px-8 bg-white text-indigo-600 hover:bg-gray-50"
                                    >
                                        🎉 Daftar Gratis
                                    </Button>
                                </Link>
                            ) : (
                                <Link href="/dashboard">
                                    <Button 
                                        size="lg" 
                                        variant="secondary"
                                        className="px-8 bg-white text-indigo-600 hover:bg-gray-50"
                                    >
                                        🏠 Ke Dashboard
                                    </Button>
                                </Link>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <footer className="bg-gray-900 py-12">
                    <div className="mx-auto max-w-7xl px-6">
                        <div className="text-center">
                            <div className="flex items-center justify-center space-x-2 mb-4">
                                <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                                    <span className="text-white font-bold text-lg">📧</span>
                                </div>
                                <span className="text-xl font-bold text-white">
                                    Sistem Manajemen Surat
                                </span>
                            </div>
                            <p className="text-gray-400">
                                Solusi terpercaya untuk manajemen surat yang efisien dan modern
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}