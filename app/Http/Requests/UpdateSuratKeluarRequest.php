<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateSuratKeluarRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'nomor_surat' => 'required|string|max:255|unique:surat_keluar,nomor_surat,' . $this->route('surat_keluar')->id,
            'tanggal_surat' => 'required|date',
            'tujuan' => 'required|string|max:255',
            'perihal' => 'required|string|max:255',
            'isi_ringkas' => 'nullable|string',
            'file_surat' => 'nullable|file|mimes:pdf,doc,docx|max:2048',
            'status' => 'sometimes|in:Draft,Dikirim,Arsip',
            'keterangan' => 'nullable|string',
        ];
    }

    /**
     * Get custom error messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'nomor_surat.required' => 'Nomor surat wajib diisi.',
            'nomor_surat.unique' => 'Nomor surat sudah ada.',
            'tanggal_surat.required' => 'Tanggal surat wajib diisi.',
            'tujuan.required' => 'Tujuan wajib diisi.',
            'perihal.required' => 'Perihal wajib diisi.',
            'file_surat.mimes' => 'File harus berformat PDF, DOC, atau DOCX.',
            'file_surat.max' => 'Ukuran file maksimal 2MB.',
        ];
    }
}