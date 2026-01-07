## React Rendering List Items – Refactor Notes

โปรเจกต์นี้เป็นตัวอย่างการแสดงรายการภาพยนตร์ (movie list) ด้วย React โดยมีการ **refactor โครงสร้างโค้ด** เพื่อให้ง่ายต่อการดูแลและขยายต่อในอนาคต

---

## โครงสร้างโปรเจกต์ (หลัง refactor)

```text
src/
├── components/
│   ├── MovieCard/
│   │   ├── GenreTag.jsx
│   │   ├── MovieDetails.jsx
│   │   ├── MovieImage.jsx
│   │   └── index.jsx
│   └── MovieList/
│       └── index.jsx
├── constants/
│   └── index.js
├── data/
│   ├── movies.jsx
│   └── teams.jsx
├── utils/
│   └── imageUtils.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

---

## รายละเอียดการ refactor หลัก

### 1. แยก Constants และ Utilities
- **ไฟล์** `src/constants/index.js`
  - เก็บค่าคงที่ เช่น
    - `DEFAULT_IMAGE_URL` สำหรับใช้เป็นรูป default เมื่อโหลดรูปไม่ได้
- **ไฟล์** `src/utils/imageUtils.js`
  - ฟังก์ชัน `handleImageError(event)` สำหรับจัดการกรณี `<img>` โหลดรูปไม่ได้ และเปลี่ยน `src` เป็น `DEFAULT_IMAGE_URL`

### 2. ปรับโครงสร้าง MovieCard ให้เป็น Component ย่อย
- เดิม: `MovieCard` มีทั้งรูปและรายละเอียดอยู่ในไฟล์เดียว
- หลัง refactor:
  - `src/components/MovieCard/index.jsx`
    - เป็นคอมโพเนนต์หลัก ใช้ semantic HTML `<article>`
    - ประกอบด้วย:
      - `MovieImage` สำหรับรูปภาพ
      - `MovieDetails` สำหรับรายละเอียดหนัง
  - `src/components/MovieCard/MovieImage.jsx`
    - แสดง `<img>` และใช้ `handleImageError` เป็น `onError` handler
  - `src/components/MovieCard/MovieDetails.jsx`
    - แสดงข้อมูลเช่น Title, Year, Runtime, Genres, IMDB Rating, IMDB Votes
    - ใช้ `<strong>` เน้น label ให้ชัดเจน
    - map `movie.genres` เป็น `GenreTag`
  - `src/components/MovieCard/GenreTag.jsx`
    - แสดง tag ของแต่ละ genre แยกเป็นคอมโพเนนต์เล็ก ๆ

### 3. สร้าง MovieList แยกจาก App
- **ไฟล์** `src/components/MovieList/index.jsx`
  - รับ prop `movies`
  - กรณีไม่มีข้อมูล แสดงข้อความ `"No movies available"`
  - กรณีมีข้อมูล:
    - map รายการ `movies` ไปเป็น `<MovieCard />`
    - ใช้ key ที่อ่านง่าย: ``${movie.title}-${movie.director}``

### 4. ทำให้ App.jsx เป็นโครงหลักที่เรียบง่าย
- **ไฟล์** `src/App.jsx`
  - import:
    - `movies` จาก `src/data/movies.jsx`
    - `MovieList` จาก `src/components/MovieList`
  - โครงสร้าง JSX หลัก:
    - `<section className="movie-list-section">`
      - `<h1>Movie List Section</h1>`
      - `<MovieList movies={movies} />`

ผลลัพธ์: `App` ทำหน้าที่เป็น composition root ไม่ต้องรู้รายละเอียดการ render card แต่ละใบ

### 5. ปรับปรุงสไตล์ด้วย CSS Variables
- **ไฟล์** `src/App.css`
  - เพิ่ม CSS variables ใน `:root` เช่น
    - ขนาดการ์ด: `--card-width`, `--card-height`
    - เงา, สีพื้นหลัง, ระยะห่าง, border-radius
    - ขนาดรูปภาพ: `--image-width`, `--image-height`
    - สไตล์ของ genre tag: สีพื้นหลัง, ขนาด, padding, margin
  - ปรับ class ต่าง ๆ:
    - `.movie-list-section` – จัด layout หลักของ section
    - `.movie-list` – จัดรายการของการ์ด
    - `.movie-list-empty` – สไตล์เวลาไม่มีข้อมูล
    - `.card-movie` – ใช้ `flex` + variables ทำให้ปรับง่าย
    - `.image-in-card-movie` – ตั้ง `object-fit: cover` ให้รูปสวยงาม
    - `.detail-in-card-movie` – จัด layout ของข้อความ

ข้อดี:
- ปรับ theme หรือ layout ได้ง่ายเพียงแก้ค่าใน `:root`
- ลด duplication ของค่าตัวเลขใน CSS

### 6. ฟอนต์และการตั้งค่าทั่วไป
- **ไฟล์** `index.html`
  - เพิ่มการโหลดฟอนต์จาก Google Fonts:
    - `Kanit` (ผ่าน `<link>` ใน `<head>`)
- **ไฟล์** `src/index.css`
  - ตั้งค่า `font-family: 'Kanit', sans-serif;` ไว้ที่ `:root` ให้ทั้งแอปใช้ฟอนต์เดียวกัน

---

## แนวคิดด้าน Maintainability

- **Separation of Concerns**:
  - แยก data (`/data`), presentation (`/components`), logic เสริม (`/utils`), และค่าคงที่ (`/constants`)
- **Reusability**:
  - คอมโพเนนต์ย่อยเช่น `MovieImage`, `MovieDetails`, `GenreTag`, `MovieList` สามารถนำไปใช้ซ้ำในหน้าอื่นได้
- **Scalability**:
  - สามารถเพิ่ม section ใหม่ (เช่น Team List ที่ใช้ `teams.jsx`) ได้โดยไม่กระทบโค้ดเดิมมาก
- **อ่านง่าย**:
  - ชื่อไฟล์และคอมโพเนนต์สื่อความหมายชัดเจน
  - JSX ใน `App.jsx` สั้น กระชับ ทำหน้าที่รวมคอมโพเนนต์เป็นหลัก

---

## การรันโปรเจกต์

- **ติดตั้ง dependencies**

```bash
npm install
```

- **รันโหมดพัฒนา**

```bash
npm run dev
```

- **รันเทสต์ (ถ้ามีการใช้งาน)**

```bash
npm test
```


