// Data ini kita 'copy' dari file dataBahanAjar.js
const dataStok = [
  {
    kode: "EKMA4116",
    judul: "Pengantar Manajemen",
    kategori: "MK Wajib",
    upbjj: "Jakarta",
    lokasiRak: "R1-A3",
    harga: 65000,
    qty: 28,
    safety: 20,
    catatanHTML: "<em>Edisi 2024, cetak ulang</em>"
  },
  {
    kode: "EKMA4115",
    judul: "Pengantar Akuntansi",
    kategori: "MK Wajib",
    upbjj: "Jakarta",
    lokasiRak: "R1-A4",
    harga: 60000,
    qty: 7,
    safety: 15,
    catatanHTML: "<strong>Cover baru</strong>"
  },
  {
    kode: "BIOL4201",
    judul: "Biologi Umum (Praktikum)",
    kategori: "Praktikum",
    upbjj: "Surabaya",
    lokasiRak: "R3-B2",
    harga: 80000,
    qty: 12,
    safety: 10,
    catatanHTML: "Butuh cetak banyak"
  },
  {
    kode: "FISIP4001",
    judul: "Dasar-Dasar Sosiologi",
    kategori: "MK Pilihan",
    upbjj: "Makassar",
    lokasiRak: "R2-C1",
    harga: 55000,
    qty: 2,
    safety: 8,
    catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder"
  }
];

const dataUpbjj = ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"];
const dataKategori = ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"];


const appStok = new Vue({
    el: '#stokApp',
    
    data: {
        // 1. DATA MASTER (dari dataBahanAjar.js)
        // 'daftarStok' adalah data utama kita.
        // Kita gunakan 'slice()' agar 'dataStok' asli tidak berubah
        daftarStok: dataStok.slice(), 
        upbjjList: dataUpbjj,
        kategoriList: dataKategori,
        
        // Data untuk edit
        sedangEdit: false,
        formEdit: {
            kode: "",
            judul: "",
            kategori: "",
            upbjj: "",
            lokasiRak: "",
            harga: 0,
            qty: 0,
            safety: 10,
            catatanHTML: ""
        },
        
        // 2. DATA UNTUK FILTER & SORT
        // v-model untuk dropdown filter
        filter: {
            upbjj: 'SEMUA', // 'SEMUA' berarti tidak difilter
            kategori: 'SEMUA',
            statusStok: 'SEMUA' // Pilihan: SEMUA, MENIPIS, KOSONG
        },
        
        // v-model untuk dropdown sort
        sortBy: 'judul', // Default sort
        sortDir: 'asc', // 'asc' (ascending) atau 'desc' (descending)

        // 3. DATA UNTUK FORM TAMBAH BARU
        // v-model untuk form tambah
        formBaru: {
            kode: "",
            judul: "",
            kategori: "",
            upbjj: "",
            lokasiRak: "",
            harga: 0,
            qty: 0,
            safety: 10, // default
            catatanHTML: ""
        },
        // Untuk menampilkan/menyembunyikan form (v-if)
        showForm: false
    },
    
    // COMPUTED: Properti terkomputasi (Poin 1.4)
    // Ini adalah 'jantung' dari fitur filter dan sort.
    // Vue akan otomatis menghitung ulang jika data di 'filter' atau 'sortBy' berubah.
    computed: {
        // Properti ini yang akan kita 'v-for' di HTML
        stokYangTampil() {
            let list = this.daftarStok;

            // --- 1. PROSES FILTER ---
            // Filter berdasarkan UPBJJ
            if (this.filter.upbjj !== 'SEMUA') {
                list = list.filter(item => item.upbjj === this.filter.upbjj);
            }
            
            // Filter berdasarkan Kategori
            if (this.filter.kategori !== 'SEMUA') {
                list = list.filter(item => item.kategori === this.filter.kategori);
            }
            
            // Filter berdasarkan Status Stok [cite: 38]
            if (this.filter.statusStok === 'MENIPIS') {
                // Tampilkan yang qty < safety TAPI TIDAK 0
                list = list.filter(item => item.qty < item.safety && item.qty > 0);
            } 
            else if (this.filter.statusStok === 'KOSONG') {
                // Tampilkan yang qty == 0
                list = list.filter(item => item.qty === 0);
            }
            // (Jika 'SEMUA', tidak perlu di-filter)

            // --- 2. PROSES SORT --- [cite: 39]
            list.sort((a, b) => {
                let A = a[this.sortBy];
                let B = b[this.sortBy];
                
                // Jika sorting berdasarkan judul (string)
                if (this.sortBy === 'judul') {
                    A = A.toLowerCase();
                    B = B.toLowerCase();
                }

                if (this.sortDir === 'asc') {
                    return A > B ? 1 : -1;
                } else {
                    return A < B ? 1 : -1;
                }
            });
            
            return list;
        }
    },
    
    // METHODS: Fungsi-fungsi (Poin 1.4)
    methods: {
        // Fungsi untuk mereset semua filter [cite: 39]
        resetFilter() {
            this.filter.upbjj = 'SEMUA';
            this.filter.kategori = 'SEMUA';
            this.filter.statusStok = 'SEMUA';
        },
        
        // Fungsi untuk membalik urutan sorting
        toggleSortDir() {
            this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
        },
        
        // Fungsi untuk menambah data baru dari form [cite: 47]
        tambahBahanAjar() {
            // Validasi sederhana (Poin 1.6)
            if (!this.formBaru.kode || !this.formBaru.judul || !this.formBaru.kategori) {
                alert('Kode, Judul, dan Kategori wajib diisi!');
                return;
            }
            
            // Masukkan data form ke array utama 'daftarStok'
            // Kita gunakan 'Object.assign' agar data reaktif
            this.daftarStok.push(Object.assign({}, this.formBaru));
            
            // Reset form & sembunyikan
            this.resetForm();
            this.showForm = false;
        },
        
        // Helper untuk membersihkan form
        resetForm() {
             this.formBaru = {
                kode: "", judul: "", kategori: "", upbjj: "",
                lokasiRak: "", harga: 0, qty: 0, safety: 10, catatanHTML: ""
            };
        },

        // Mulai proses edit
        mulaiEdit(item) {
            this.sedangEdit = true;
            // Salin data item ke form edit
            this.formEdit = Object.assign({}, item);
            // Scroll ke form edit
            this.$nextTick(() => {
                document.querySelector('.form-edit-container').scrollIntoView({ behavior: 'smooth' });
            });
        },

        // Simpan hasil edit
        simpanEdit() {
            // Validasi
            if (!this.formEdit.judul || !this.formEdit.kategori) {
                alert('Judul dan Kategori wajib diisi!');
                return;
            }

            // Cari indeks item yang diedit
            const index = this.daftarStok.findIndex(item => item.kode === this.formEdit.kode);
            if (index !== -1) {
                // Update data
                this.daftarStok[index] = Object.assign({}, this.formEdit);
                alert('Data berhasil diperbarui!');
                this.batalEdit();
            }
        },

        // Batal edit
        batalEdit() {
            this.sedangEdit = false;
            this.formEdit = {
                kode: "", judul: "", kategori: "", upbjj: "",
                lokasiRak: "", harga: 0, qty: 0, safety: 10, catatanHTML: ""
            };
        }
    }
});