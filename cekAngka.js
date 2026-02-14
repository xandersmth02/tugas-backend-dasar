// File: cekAngka.js
let batasAtas = 20;
console.log("Mencari angka GENAP dari 1 sampai " + batasAtas);
for (let i = 1; i <= batasAtas; i++) {
// Jika sisa bagi 2 adalah 0, berarti Genap
if (i % 2 === 0) {
console.log("Angka " + i + " adalah GENAP");
}
}