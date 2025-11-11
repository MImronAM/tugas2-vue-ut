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
      
        daftarStok: dataStok.slice(), 
        upbjjList: dataUpbjj,
        kategoriList: dataKategori,
        
    
        sedangEdit: false,
        formEdit: {
            kode: "",
            judul: "",
            kategori: "",
            upbjj: "",
            lokasiRak: "",
            harga: 0,
            hargaInput: "",
            qty: 0,
            safety: 10,
            catatanHTML: ""
        },
        
       
        filter: {
            upbjj: 'SEMUA', 
            statusStok: 'SEMUA' 
        },
        
      
        sortBy: 'judul', 
        sortDir: 'asc', 

        
        formBaru: {
            kode: "",
            judul: "",
            kategori: "",
            upbjj: "",
            lokasiRak: "",
            harga: 0,
            hargaInput: "",
            qty: 0,
            safety: 0,
            catatanHTML: ""
        },
        
        showForm: false
    },
    
  
    computed: {
       
        stokYangTampil() {
            let list = this.daftarStok;

       
            if (this.filter.upbjj !== 'SEMUA') {
                list = list.filter(item => item.upbjj === this.filter.upbjj);
            }
            
      
            if (this.filter.kategori !== 'SEMUA') {
                list = list.filter(item => item.kategori === this.filter.kategori);
            }
            
    
            if (this.filter.statusStok === 'MENIPIS') {
          
                list = list.filter(item => item.qty < item.safety && item.qty > 0);
            } 
            else if (this.filter.statusStok === 'KOSONG') {
   
                list = list.filter(item => item.qty === 0);
            }
            list.sort((a, b) => {
                let A = a[this.sortBy];
                let B = b[this.sortBy];
                
        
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
 
    methods: {

        resetFilter() {
            this.filter.upbjj = 'SEMUA';
            this.filter.kategori = 'SEMUA';
            this.filter.statusStok = 'SEMUA';
        },
        

        toggleSortDir() {
            this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
        },
        
   
        tambahBahanAjar() {
     
            if (!this.formBaru.kode || !this.formBaru.judul || !this.formBaru.kategori) {
                alert('Kode, Judul, dan Kategori wajib diisi!');
                return;
            }
    
            this.daftarStok.push(Object.assign({}, this.formBaru));
    
            this.showForm = false;
        },
        
 
        resetForm() {
             this.formBaru = {
                kode: "", judul: "", kategori: "", upbjj: "",
                lokasiRak: "", harga: 0, hargaInput: "", qty: 0, safety: 0, catatanHTML: ""
            };
        },

        // Mulai proses edit
        mulaiEdit(item) {
            this.sedangEdit = true;
        
            this.formEdit = Object.assign({}, item);
  
            this.formEdit.hargaInput = this.formatHargaDisplay(item.harga);
    
            this.$nextTick(() => {
                document.querySelector('.form-edit-container').scrollIntoView({ behavior: 'smooth' });
            });
        },

  
        formatHargaDisplay(harga) {
            if (!harga) return '';
            return harga.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        },

        formatHargaInput(event) {
 
            let value = this.formEdit.hargaInput;
      
            let cleanValue = value.replace(/[^\d]/g, '');
            
    
            this.formEdit.harga = cleanValue ? parseInt(cleanValue) : 0;
            
 
            if (cleanValue) {
                this.formEdit.hargaInput = cleanValue.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
            }
        },
       
        formatHargaInputBaru(event) {
       
            let value = this.formBaru.hargaInput;
            
  
            let cleanValue = value.replace(/[^\d]/g, '');
      
            this.formBaru.harga = cleanValue ? parseInt(cleanValue) : 0;
            
    
            if (cleanValue) {
                this.formBaru.hargaInput = cleanValue.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
            }
        },

   
        simpanEdit() {
     
            if (!this.formEdit.judul || !this.formEdit.kategori) {
                alert('Judul dan Kategori wajib diisi!');
                return;
            }

            const index = this.daftarStok.findIndex(item => item.kode === this.formEdit.kode);
            if (index !== -1) {
            
                this.daftarStok[index] = Object.assign({}, this.formEdit);
                alert('Data berhasil diperbarui!');
                this.batalEdit();
            }
        },
        batalEdit() {
            this.sedangEdit = false;
            this.formEdit = {
                kode: "", judul: "", kategori: "", upbjj: "",
                lokasiRak: "", harga: 0, hargaInput: "", qty: 0, safety: 10, catatanHTML: ""
            };
        }
    }
});