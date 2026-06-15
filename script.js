// ==========================================
// 1. DEFINISI NODE (Materi: Single Linked List)
// ==========================================
class PasienNode {
    constructor(nama, usia, urgensi) {
        this.nama = nama;
        this.usia = usia;
        this.urgensi = parseInt(urgensi); // 1: Merah, 2: Kuning, 3: Hijau
        this.next = null; 
    }
}

// ==========================================
// 2. STRUKTUR LINKED LIST & OPERASINYA
// ==========================================
class AntreanLinkedList {
    constructor() {
        this.head = null; 
        this.tail = null; 
    }

    // --- OPERASI 1: TAMBAH DATA (Insert Tail) ---
    tambahPasien(nama, usia, urgensi) {
        const nodeBaru = new PasienNode(nama, usia, urgensi);

        if (this.head === null) {
            this.head = nodeBaru;
            this.tail = nodeBaru;
        } else {
            // Pastikan tail yang lama menyambung ke node baru, lalu perbarui tail
            this.tail.next = nodeBaru;
            this.tail = nodeBaru;
        }
        
        // Langsung panggil fungsi tampilkan data agar langsung muncul di layar!
        this.tampilkanData();
    }

    // --- OPERASI 2: HAPUS DATA PALING DEPAN (Delete Head) ---
    panggilPasien() {
        if (this.head === null) {
            alert("Antrean kosong! Tidak ada pasien yang bisa dipanggil.");
            return;
        }

        const pasienDipanggil = this.head;
        let infoKuota = pasienDipanggil.urgensi === 3 ? "[PANGGILAN KUOTA HIJAU]" : "[PANGGILAN PRIORITAS]";
        
        alert(`${infoKuota}\nMemanggil Pasien: ${pasienDipanggil.nama} (Usia: ${pasienDipanggil.usia} Thn)`);

        this.head = this.head.next;
        if (this.head === null) {
            this.tail = null;
        }
        this.tampilkanData();
    }

    // --- OPERASI 3: BATALKAN PASIEN (Delete Spesifik) ---
    cancelPasien(namaPasien) {
        if (this.head === null) return;

        if (this.head.nama === namaPasien) {
            this.head = this.head.next;
            if (this.head === null) this.tail = null;
            this.tampilkanData();
            return;
        }

        let curr = this.head;
        let prev = null;
        while (curr !== null && curr.nama !== namaPasien) {
            prev = curr;
            curr = curr.next;
        }

        if (curr !== null) {
            prev.next = curr.next;
            if (curr === this.tail) {
                this.tail = prev;
            }
        }
        this.tampilkanData();
    }

    // --- OPERASI 4 & 5: SORTING BERBASIS KUOTA VISUAL 3:1 (STABLE SORT) ---
    urutkanUrgensi() {
        if (this.head === null || this.head.next === null) {
            alert("Antrean terlalu sedikit untuk diurutkan.");
            return;
        }

        // Langkah A: Pisahkan pasien ke dalam 2 array sementara (Urgen vs Biasa)
        let listUrgen = []; 
        let listBiasa = []; 

        let curr = this.head;
        while (curr !== null) {
            if (curr.urgensi === 1 || curr.urgensi === 2) {
                listUrgen.push(curr);
            } else {
                listBiasa.push(curr);
            }
            curr = curr.next;
        }

        // Langkah B: Urutkan listUrgen dengan Stable Bubble Sort (Merah mendahului Kuning)
        // Urutan kedatangan sesama warna otomatis aman karena hanya menukar jika indeks j > j+1
        for (let i = 0; i < listUrgen.length - 1; i++) {
            for (let j = 0; j < listUrgen.length - i - 1; j++) {
                if (listUrgen[j].urgensi > listUrgen[j + 1].urgensi) {
                    let temp = listUrgen[j];
                    listUrgen[j] = listUrgen[j + 1];
                    listUrgen[j + 1] = temp;
                }
            }
        }

        // Langkah C: Jalin ulang Linked List dengan rumus Kuota 3 Urgen : 1 Biasa
        this.head = null;
        this.tail = null;

        let indeksUrgen = 0;
        let indeksBiasa = 0;
        let counterUrgenBerturut = 0;

        while (indeksUrgen < listUrgen.length || indeksBiasa < listBiasa.length) {
            
            // Kondisi sisip pasien Biasa (Hijau) tiap 3 urgen berturut-turut
            if (counterUrgenBerturut === 3 && indeksBiasa < listBiasa.length) {
                this.sambungNodeKeList(listBiasa[indeksBiasa]);
                indeksBiasa++;
                counterUrgenBerturut = 0; 
            } 
            // Kondisi masukkan pasien Urgen (Merah/Kuning)
            else if (indeksUrgen < listUrgen.length) {
                this.sambungNodeKeList(listUrgen[indeksUrgen]);
                indeksUrgen++;
                counterUrgenBerturut++;
            } 
            // Masukkan sisa pasien biasa jika pasien urgen sudah habis
            else if (indeksBiasa < listBiasa.length) {
                this.sambungNodeKeList(listBiasa[indeksBiasa]);
                indeksBiasa++;
            }
        }

        alert("Antrean disusun ulang!\nAturan: Merah > Kuning > Waktu Datang > Kuota 3:1.");
        this.tampilkanData();
    }

    // Fungsi pembantu untuk menyambungkan kembali objek node ke linked list utama
    sambungNodeKeList(node) {
        node.next = null; // Putuskan pointer lama agar tidak terjadi loop/error
        if (this.head === null) {
            this.head = node;
            this.tail = node;
        } else {
            this.tail.next = node;
            this.tail = node; // Pastikan TAIL selalu diperbarui ke ujung belakang
        }
    }

    // --- TAMPILKAN DATA (Traversal Linked List) ---
    tampilkanData() {
        const container = document.getElementById("containerAntrean");
        container.innerHTML = ""; 

        if (this.head === null) {
            container.innerHTML = '<p class="empty-text">Belum ada pasien di dalam antrean.</p>';
            return;
        }

        let curr = this.head;
        let nomorUrut = 1;
        while (curr !== null) {
            let teksUrgensi = "";
            if (curr.urgensi === 1) teksUrgensi = "Gawat Darurat";
            else if (curr.urgensi === 2) teksUrgensi = "Darurat Ringan";
            else teksUrgensi = "Biasa";

            const nodeDiv = document.createElement("div");
            nodeDiv.className = `patient-node urgensi-${curr.urgensi}`;
            nodeDiv.innerHTML = `
                <span style="font-size:0.8rem; background:rgba(0,0,0,0.3); padding:2px 6px; border-radius:3px;">No. ${nomorUrut}</span>
                <h3 style="margin-top:5px;">${curr.nama}</h3>
                <p>Usia: ${curr.usia} Thn</p>
                <p><strong>${teksUrgensi}</strong></p>
                <button class="btn-delete-item" onclick="antreanSistem.cancelPasien('${curr.nama}')">Batalkan</button>
            `;

            container.appendChild(nodeDiv);
            curr = curr.next; 
            nomorUrut++;
        }
    }
}

// ==========================================
// 3. MENGHUBUNGKAN TOMBOL WEB KE LOGIKA
// ==========================================
const antreanSistem = new AntreanLinkedList();

document.getElementById("formPasien").addEventListener("submit", function(e) {
    e.preventDefault(); 
    const nama = document.getElementById("nama").value;
    const usia = document.getElementById("usia").value;
    const urgensi = document.getElementById("urgensi").value;

    antreanSistem.tambahPasien(nama, usia, urgensi);
    document.getElementById("formPasien").reset();
});

document.getElementById("btnPanggil").addEventListener("click", function() {
    antreanSistem.panggilPasien();
});

document.getElementById("btnUrutkan").addEventListener("click", function() {
    antreanSistem.urutkanUrgensi();
});