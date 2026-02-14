// File: satpam.js
let umurPengunjung = 20; // Coba ubah angka ini nanti
let bawaKTP = true; // Coba ubah jadi true
console.log("--- Pengecekan Masuk Bioskop ---");
// Logika: Harus 17+ DAN bawa KTP
if (umurPengunjung >= 17 && bawaKTP === true) {
console.log("Silakan Masuk, selamat menonton!");
} else if (umurPengunjung >= 17 && bawaKTP === false) {
console.log("Maaf, umur cukup tapi Anda lupa bawa KTP.");
} else {
console.log("Dilarang Masuk! Belum cukup umur.");
}
