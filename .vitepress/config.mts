import { defineConfig } from 'vitepress'

export default defineConfig({
  srcDir: 'docs',
  title: 'Rawatin',
  description: 'Panduan pengguna aplikasi',
  themeConfig: {
    logo: '/logo.png',
    footer: {
      message: 'Panduan pengguna Rawatin',
      copyright: 'Copyright © 2026 Rawatin'
    },
    nav: [
      { text: 'Beranda', link: '/' },
      {
        text: 'Role',
        items: [
          { text: 'admin', link: '/roles/admin' },
          { text: 'dokter', link: '/roles/dokter' },
          { text: 'apoteker', link: '/roles/apoteker' },
          { text: 'kasir', link: '/roles/kasir' },
          { text: 'perawat', link: '/roles/perawat' },
          { text: 'petugas-loket', link: '/roles/petugas-loket' }
        ]
      }
    ],
    sidebar: [
      {
        text: 'Dokumentasi Role',
        items: [
          {
            text: 'Admin',
            link: '/roles/admin',
            items: [
              { text: 'Beranda', link: '/roles/admin/beranda' },
              {
                text: 'Pendaftaran',
                link: '/roles/admin/pendaftaran',
                items: [
                  { text: 'Pasien', link: '/roles/admin/pasien' },
                  { text: 'Impor Pasien', link: '/roles/admin/impor-pasien' },
                  { text: 'Kunjungan', link: '/roles/admin/kunjungan' },
                  { text: 'Antrean Poli', link: '/roles/admin/antrean-poli' },
                  { text: 'Layar Antrean', link: '/roles/admin/layar-antrean' }
                ]
              },
              {
                text: 'Pelayanan',
                link: '/roles/admin/pelayanan',
                items: [
                  { text: 'Pemeriksaan', link: '/roles/admin/pemeriksaan'},
                  { text: 'Resep', link: '/roles/admin/resep'}
                ]
              },
              {
                text: 'Farmasi',
                link: '/roles/admin/farmasi',
                items: [
                  { text: 'Penyerahan Obat', link: '/roles/admin/penyerahan-obat' },
                  { text: 'Stok Obat', link: '/roles/admin/stok-obat' }
                ]
              },
              {
                text: 'Keuangan',
                link: '/roles/admin/keuangan',
                items: [
                  { text: 'Kasir', link: '/roles/admin/kasir' },
                  { text: 'Rekap Shift', link: '/roles/admin/rekap-shift' },
                  { text: 'Piutang Pasien', link: '/roles/admin/piutang-pasien' }
                ]
              },
              {
                text: 'Data Master',
                link: '/roles/admin/data-master',
                items: [
                  { text: 'Unit Layanan', link: '/roles/admin/unit-layanan' },
                  { text: 'Tenaga Kesehatan', link: '/roles/admin/tenaga-kesehatan' },
                  { text: 'Penjamin', link: '/roles/admin/penjamin' },
                  { text: 'Layanan dan Tarif', link: '/roles/admin/layanan-tarif' },
                  { text: 'Obat', link: '/roles/admin/obat' },
                  { text: 'Lokasi Stok', link: '/roles/admin/lokasi-stok' },
                  { text: 'Kode ICD', link: '/roles/admin/kode-icd' }
                ]
              },
              {
                text: 'Pengaturan',
                link: '/roles/admin/pengaturan',
                items: [
                  { text: 'Profil Faskes', link: '/roles/admin/profil-faskes' },
                  { text: 'Penomoran', link: '/roles/admin/penomoran' },
                  { text: 'Staf', link: '/roles/admin/staf' },
                  { text: 'Peran dan Izin', link: '/roles/admin/peran-izin' },
                  { text: 'Jejak Audit', link: '/roles/admin/jejak-audit' }
                ]
              }
            ]
          },
          {
            text: 'Dokter',
            link: '/roles/dokter',
            items: [
              { text: 'Beranda', link: '/roles/dokter/beranda'},
              {
                text: 'Pendaftaran',
                link: '/roles/dokter/pendaftaran',
                items: [
                  { text: 'Pasien', link: '/roles/dokter/pasien' },
                  { text: 'Antrean Poli', link: '/roles/dokter/antrean-poli' }               
                ]
              },
              {
                text: 'Pelayanan',
                link: '/roles/dokter/pelayanan',
                items: [
                  { text: 'Pemeriksaan', link: '/roles/dokter/pemeriksaan'},
                  { text: 'Resep', link: '/roles/dokter/resep'}
                ]
              },
              {
                text: 'Data Master',
                link: '/roles/dokter/data-master',
                items: [
                  { text: 'Unit Layanan', link: '/roles/dokter/unit-layanan' },
                  { text: 'Tenaga Kesehatan', link: '/roles/dokter/tenaga-kesehatan' },
                  { text: 'Layanan dan Tarif', link: '/roles/dokter/layanan-tarif' },
                  { text: 'Obat', link: '/roles/dokter/obat' },
                  { text: 'Lokasi Stok', link: '/roles/dokter/lokasi-stok' },
                  { text: 'Kode ICD', link: '/roles/dokter/kode-icd' }
                ]
              },
              {
                text: 'Pengaturan',
                link: '/roles/dokter/pengaturan',
                items: [
                  { text: 'Profil Faskes', link: '/roles/dokter/profil-faskes' },
                  { text: 'Penomoran', link: '/roles/dokter/penomoran' }
                ]
              }
            ]
          },
          {
            text: 'Perawat',
            link: '/roles/perawat',
            items: [
              { text: 'Beranda', link: '/roles/perawat/beranda' },
              {
                text: 'Pendaftaran',
                link: '/roles/perawat/pendaftaran',
                items: [
                  { text: 'Pasien', link: '/roles/perawat/pasien' },
                  { text: 'Antrean Poli', link: '/roles/perawat/antrean-poli' }
                ]
              },
              {
                text: 'Pelayanan',
                link: '/roles/perawat/pelayanan',
                items: [
                  { text: 'Pemeriksaan', link: '/roles/perawat/pemeriksaan'}
                ]
              },
              {
                text: 'Data Master',
                link: '/roles/perawat/data-master',
                items: [
                  { text: 'Unit Layanan', link: '/roles/perawat/unit-layanan' },
                  { text: 'Tenaga Kesehatan', link: '/roles/perawat/tenaga-kesehatan' },
                  { text: 'Layanan dan Tarif', link: '/roles/perawat/layanan-tarif' }
                ]
              }
            ]
          },
                    {
                      text: 'Apoteker',
                      link: '/roles/apoteker',
                      items: [
                        { text: 'Beranda', link: '/roles/apoteker/beranda' },
                        {
                          text: 'Pendaftaran',
                          link: '/roles/apoteker/pendaftaran',
                          items: [
                            { text: 'Pasien', link: '/roles/apoteker/pasien' },
                            { text: 'Antrean Poli', link: '/roles/apoteker/antrean-poli' }
                          ]
                        },
                        {
                          text: 'Farmasi',
                          link: '/roles/apoteker/farmasi',
                          items: [
                            { text: 'Penyerahan Obat', link: '/roles/apoteker/penyerahan-obat' },
                            { text: 'Stok Obat', link: '/roles/apoteker/stok-obat' }
                          ]
                        },
                        {
                          text: 'Data Master',
                          link: '/roles/apoteker/data-master',
                          items: [
                            { text: 'Unit Layanan', link: '/roles/apoteker/unit-layanan' },
                            { text: 'Penjamin', link: '/roles/apoteker/penjamin' },
                            { text: 'Obat', link: '/roles/apoteker/obat' },
                            { text: 'Lokasi Stok', link: '/roles/apoteker/lokasi-stok' }
                          ]
                        }
                      ]
                    },
          {
            text: 'Kasir',
            link: '/roles/kasir',
            items: [
              { text: 'Beranda', link: '/roles/kasir/beranda' },
              {
                text: 'Pendaftaran',
                link: '/roles/kasir/pendaftaran',
                items: [
                  { text: 'Pasien', link: '/roles/kasir/pasien' }
                ]
              },
              {
                text: 'Keuangan',
                link: '/roles/kasir/keuangan',
                items: [
                  { text: 'Kasir', link: '/roles/kasir/kasir' },
                  { text: 'Rekap Shift', link: '/roles/kasir/rekap-shift' },
                  { text: 'Piutang Pasien', link: '/roles/kasir/piutang-pasien' }
                ]
              },
              {
                text: 'Data Master',
                link: '/roles/kasir/data-master',
                items: [
                  { text: 'Unit Layanan', link: '/roles/kasir/unit-layanan' },
                  { text: 'Penjamin', link: '/roles/kasir/penjamin' },
                  { text: 'Layanan dan Tarif', link: '/roles/kasir/layanan-tarif' }
                ]
              }
            ]
          },
          {
            text: 'Petugas Loket',
            link: '/roles/petugas-loket',
            items: [
              { text: 'Beranda', link: '/roles/petugas-loket/beranda' },
              {
                text: 'Pendaftaran',
                link: '/roles/petugas-loket/pendaftaran',
                items: [
                  { text: 'Pasien', link: '/roles/petugas-loket/pasien' },
                  { text: 'Impor Pasien', link: '/roles/petugas-loket/impor-pasien' },
                  { text: 'Kunjungan', link: '/roles/petugas-loket/kunjungan' },
                  { text: 'Antrean Poli', link: '/roles/petugas-loket/antrean-poli' }
                ]
              },
              {
                text: 'Data Master',
                link: '/roles/petugas-loket/data-master',
                items: [
                  { text: 'Unit Layanan', link: '/roles/petugas-loket/unit-layanan' },
                  { text: 'Tenaga Kesehatan', link: '/roles/petugas-loket/tenaga-kesehatan' },
                  { text: 'Penjamin', link: '/roles/petugas-loket/penjamin' }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
})
