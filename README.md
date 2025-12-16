# 🧩 UTS WSE - Orders API
**Nama:** Rifat Alhadi  
**NIM:** 230104040228  
**Kelas:** TI23A  
**Project:** UTS-WSE-230104040228  
**Tema:** Orders (Product, Quantity, Price)

Project ini merupakan tugas Ujian Tengah Semester (UTS) mata kuliah Web Service & Engineering.  
Tema project ditentukan berdasarkan digit akhir NIM. Karena NIM berakhiran **8**, maka topik yang dikerjakan adalah **Orders** yang memiliki field `product`, `quantity`, dan `price`.

## 📂 Struktur Folder

TS-WSE-230104040228/
│
├── app.js
├── package.json
├── controllers/
│ └── ordersController.js
├── routes/
│ └── ordersRoutes.js
├── data/
│ └── ordersData.js
└── README.md

## 🚀 Cara Menjalankan Project

1. Jalankan terminal di folder project  
2. Install dependensi:
   ```bash
   npm install
npm run dev

```markdown
## 🧠 Endpoint API

| Method | Endpoint | Deskripsi |
|--------|-----------|-----------|
| GET | /api/orders | Menampilkan semua orders |
| GET | /api/orders/:id | Menampilkan order berdasarkan ID |
| POST | /api/orders | Menambahkan order baru |
| PUT | /api/orders/:id | Mengubah data order |
| DELETE | /api/orders/:id | Menghapus order |
| GET | /api/info | Menampilkan identitas pembuat project |


## 🧪 Simulasi Postman (Rangkuman)

| Kasus | Request Body | Status | Warna | Pesan |
|-------|---------------|--------|--------|--------|
| Lengkap (ada quantity) | product, quantity, price | 201 | 🟢 Hijau | Order berhasil ditambahkan |
| Tanpa quantity | product, price | 400 | 🔴 Merah | Field 'quantity' wajib diisi |
| GET semua | – | 200 | 🟢 Hijau | Daftar semua orders |
| PUT /:id | update data | 200 | 🟢 Hijau | Order berhasil diperbarui |
| DELETE /:id | hapus data | 200 | 🟢 Hijau | Order berhasil dihapus |
| INFO | – | 200 | 🟢 Hijau | Informasi project |

---     