# Coffee Shop Menu Management

โปรแกรมจัดการเมนูกาแฟด้วย TypeScript และ Node.js (รายวิชา 273372 การโปรแกรมเว็บฝั่งเซิร์ฟเวอร์)

## โครงสร้างโปรเจกต์
- `src/coffee.ts` — กำหนดชนิดข้อมูล `CoffeeType`, `Coffee` และข้อมูลเมนูเริ่มต้น
- `src/menu-functions.ts` — ฟังก์ชันจัดการเมนู (ค้นหา, เพิ่ม, ลบ, คำนวณยอดรวมและราคาเฉลี่ย)
- `src/coffee-menu.ts` — คลาส `CoffeeMenu`
- `src/app.ts` — จุดเริ่มต้นของโปรแกรม

## วิธีใช้งาน
```bash
npm install
npm run typecheck
npm start