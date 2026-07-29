# Roky School Trash

Game edukasi kebersihan sekolah bergenre cleaning simulation dan adventure
dengan sudut pandang top-down. Implementasi mengikuti GDD terbaru dan memakai
aset visual serta audio asli yang tersedia di proyek.

## Struktur

```text
PROYEK_GAME_CODEX/
|-- index.html
|-- menu_level.html
|-- story.html
|-- README.md
|-- assets/
|   |-- css/
|   |   |-- main.css
|   |   |-- menu-level.css
|   |   |-- story.css
|   |   `-- level-game.css
|   `-- js/
|       |-- main.js
|       |-- menu-level.js
|       |-- story.js
|       `-- level-engine.js
`-- levels/
    |-- level1.html
    |-- level2.html
    |-- level3.html
    |-- level4.html
    `-- level5.html
```

## Alur Halaman

1. `index.html` menampilkan halaman awal, karakter, pengaturan, dan penukaran koin.
2. Permainan baru menampilkan prolog Roky dan Korokos melalui `story.html`.
3. `menu_level.html` membaca progres dan membuka level secara berurutan.
4. Sebelum Level 1, visual novel Levi dan Pak Bima menjelaskan misi.
5. Pemain menggerakkan Levi dengan WASD/tombol arah dan mendekati objek.
6. Setiap level memberikan 10 koin pada penyelesaian pertama.
7. Setelah lima level selesai, 50 koin ditukar untuk melihat ending.

## Pengelolaan

- Ubah tampilan halaman awal melalui `assets/css/main.css`.
- Ubah tampilan peta level melalui `assets/css/menu-level.css`.
- Ubah tampilan gameplay melalui `assets/css/level-game.css`.
- Ubah tugas, alat, dan timer semua level melalui `assets/js/level-engine.js`.
- Ubah dialog prolog, briefing misi, dan ending melalui `assets/js/story.js`.
