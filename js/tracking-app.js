
const dataStok = [
  { kode: "EKMA4116", judul: "Pengantar Manajemen",  },
  { kode: "EKMA4115", judul: "Pengantar Akuntansi", },
  { kode: "BIOL4201", judul: "Biologi Umum (Praktikum)", },
  { kode: "FISIP4001", judul: "Dasar-Dasar Sosiologi", }
  
];

const dataPengiriman = [
  { kode: "REG", nama: "Reguler (3-5 hari)" },
  { kode: "EXP", nama: "Ekspres (1-2 hari)" }
]; 

const dataPaket = [
  { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116","EKMA4115"], harga: 120000 },
  { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201","FISIP4001"], harga: 140000 }
]; 



const appTracking = new Vue({
    el: '#trackingApp',
    
    data: {
       
        daftarDo: [], 
        
       
        stokMasterList: dataStok,
        paketList: dataPaket, 
        ekspedisiList: dataPengiriman,
        
        formBaru: {
            nim: '',
            nama: '',
            ekspedisi: 'REG', 
            tanggalKirim: ''
        },
        paketTerpilih: null, 
     
        errorNim: ''
    },

  
    computed: {
        
       
        nomorDoBaru() {
            const tahun = new Date().getFullYear();
            const sequence = this.daftarDo.length + 1;
            const sequenceFormatted = String(sequence).padStart(3, '0'); 
            return `DO${tahun}-${sequenceFormatted}`;
        },
      
        totalHargaBaru() {
          
            if (this.paketTerpilih) {
                return this.paketTerpilih.harga; 
            }
            return 0;
        },
        
     
        detailIsiPaketTerpilih() {
            if (!this.paketTerpilih) {
                return []; 
            }
            
            
            return this.paketTerpilih.isi.map(kodeMK => {
               
                const mataKuliah = this.stokMasterList.find(item => item.kode === kodeMK);
                
                if (mataKuliah) {
                    return mataKuliah.judul; 
                } else {
                    return `(Kode: ${kodeMK} tidak ditemukan)`; 
                }
            });
        }
    },

   
    methods: {
        
        tambahDo() {
           
            if (!this.formBaru.nim || !this.formBaru.nama || !this.paketTerpilih) {
                alert('Harap isi semua field yang wajib (NIM, Nama, Paket).');
                return; 
            }
            
         
            const doBaru = {
                nomorDo: this.nomorDoBaru,
                nim: this.formBaru.nim,
                nama: this.formBaru.nama,
                ekspedisi: this.formBaru.ekspedisi, 
                tanggalKirim: this.formBaru.tanggalKirim,
                paket: this.paketTerpilih, 
                totalHarga: this.totalHargaBaru, 
                status: 'Sedang Diproses'
            };
            
        
            this.daftarDo.push(doBaru);
            
        
            this.formBaru.nim = '';
            this.formBaru.nama = '';
            this.formBaru.ekspedisi = 'REG';
            this.paketTerpilih = null;
            this.setTanggalHariIni();
        },
        
        setTanggalHariIni() {
            const today = new Date().toISOString().split('T')[0];
            this.formBaru.tanggalKirim = today;
        }
    },
    

    watch: {
        'formBaru.nim'(valNIMBaru) {
            if (isNaN(valNIMBaru) && valNIMBaru.length > 0) {
                this.errorNim = 'NIM harus berupa angka.';
            } else if (valNIMBaru.length > 0 && valNIMBaru.length < 8) {
                this.errorNim = 'NIM sepertinya terlalu pendek.';
            } else {
                this.errorNim = ''; 
            }
        },
        
        paketTerpilih(valPaketBaru) {
            if (valPaketBaru && !this.formBaru.tanggalKirim) {
                this.setTanggalHariIni();
            }
        }
    },
    
    mounted() {
        this.setTanggalHariIni();
    }
});