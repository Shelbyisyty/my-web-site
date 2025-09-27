import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// ReactJS: ไลบรารี JavaScript สำหรับสร้างส่วนติดต่อผู้ใช้ (UI) ที่รวดเร็วและโต้ตอบได้ 
// Node.js & Express: เฟรมเวิร์กสำหรับสร้างเว็บเซิร์ฟเวอร์และ API ฝั่ง Backend 
// SQLite: ฐานข้อมูลแบบไฟล์ที่ไม่มีการติดตั้งเซิร์ฟเวอร์ เหมาะสำหรับโปรเจกต์ขนาดเล็กถึงกลางและง่ายต่อการเริ่มต้น ในการลองทำ
// Bootstrap 5: เฟรมเวิร์ก CSS 
// Axios: ไลบรารีสำหรับทำคำร้องขอ HTTP จากฝั่ง Frontend ไปยัง Backend 
// bcryptjs: ไลบรารีสำหรับเข้ารหัสพาสเวิร์ดผ่านเพื่อความปลอดภัย
// jsonwebtoken: ไลบรารีสำหรับสร้างและยืนยัน JSON Web Tokens (JWT) เพื่อการยืนยันตัวตน
