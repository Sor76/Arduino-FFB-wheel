---
layout: default
title: สอนทำพวงมาลัย FFB ขนาดเล็ก (fw-v250dwk)
---

# สอนทำพวงมาลัย FFB ขนาดเล็ก

ทำพวงมาลัยเกมแข่งรถแบบมี Force Feedback ด้วย **Arduino Leonardo**, เซนเซอร์แม่เหล็ก **AS5600**, joystick แกนเดียวสำหรับคันเร่ง/เบรก และไดรเวอร์มอเตอร์ **L298N** ใช้เฟิร์มแวร์สำเร็จรูป `fw-v250dwk` โดยไม่ต้องคอมไพล์โค้ดเอง


<div class="btn-row">
  <a class="btn" href="wiring_th.html">เริ่มทำ: ต่อสาย แฟลช และตั้งค่า →</a>
  <a class="btn btn-alt" href="bom.html">ดูรายการอุปกรณ์และข้อกำหนด</a>
</div>

## คำเตือนก่อนเริ่ม

> **ความปลอดภัย:** มอเตอร์ FFB อาจทำให้บาดเจ็บได้ ยึดมอเตอร์และพวงมาลัยให้แน่น ทดสอบครั้งแรกด้วยแรงดันต่ำและไม่มีโหลด วางมือให้พ้นพวงมาลัยขณะเปิดไฟ และเตรียมวิธีตัดไฟที่เอื้อมถึงทันที

## โครงการนี้ทำอะไรได้บ้าง

- แสดงเป็นอุปกรณ์พวงมาลัย FFB ให้เกมบน Windows
- อ่านตำแหน่งพวงมาลัยด้วย AS5600
- ใช้ joystick แกนเดียวแบ่งเป็นเบรกและคันเร่ง
- ใช้เฟิร์มแวร์สำเร็จรูปและโปรแกรม GUI ตั้งค่า

**ข้อจำกัด:** ทดสอบกับ Arduino Leonardo เท่านั้น และขั้นตอนในเอกสารนี้จัดทำสำหรับ Windows แกน joystick ไม่มี dead zone ที่ตำแหน่งกึ่งกลาง ส่วนแรงและการตอบสนองขึ้นกับมอเตอร์กับไดรเวอร์ที่ใช้ โปรดตรวจรุ่นและพิกัดชิ้นส่วนตาม [รายการอุปกรณ์](bom.html) ก่อนจ่ายไฟ

## วิดีโอสอน

<a class="video-card" href="https://youtu.be/NNw6jgSL-3Q?t=72" target="_blank" rel="noopener">
  <img src="https://img.youtube.com/vi/NNw6jgSL-3Q/hqdefault.jpg" alt="ภาพตัวอย่างวิดีโอสอนทำพวงมาลัย FFB">
  <span class="play" aria-hidden="true">▶</span>
</a>

คลิกภาพเพื่อเปิดคลิปบน YouTube

## ภาพรวมขั้นตอน

| ตอน | งาน | คู่มือ |
|---|---|---|
| เตรียม | เตรียมอุปกรณ์และประกอบโครงสร้าง | [ขั้น 0](wiring_th.html#s0) · [ขั้น 1](wiring_th.html#s1) |
| A | ต่อ shield, AS5600, joystick และสายสัญญาณ/มอเตอร์ไป L298N | [A1](wiring_th.html#a1) · [A2](wiring_th.html#a2) · [A3](wiring_th.html#a3) · [A4](wiring_th.html#a4) |
| B | แฟลชเฟิร์มแวร์ ตรวจแกน และตั้งค่า GUI โดยยังไม่ต่อไฟมอเตอร์ | [B1](wiring_th.html#b1) · [B2](wiring_th.html#b2) · [B3](wiring_th.html#b3) |
| C | ต่อไฟมอเตอร์ ตรวจสาย และทดสอบ | [C1](wiring_th.html#c1) · [C2](wiring_th.html#c2) · [C3](wiring_th.html#c3) |

## ชุดที่เอกสารนี้อ้างอิง

| รายการ | ค่า |
|---|---|
| เฟิร์มแวร์ | `fw-v250dwk` |
| โปรแกรมตั้งค่า | Arduino-FFB-gui v2.6.6 |
| บอร์ด | Arduino Leonardo (ATmega32U4) |
| ระบบปฏิบัติการ | Windows |


## ดาวน์โหลดและข้อมูลเพิ่มเติม

- **เฟิร์มแวร์ `.hex`:** [Releases ของ repository นี้](https://github.com/Sor76/Arduino-FFB-wheel/releases)
- **XLoader:** อยู่ในโฟลเดอร์ `XLoader` ของ repository นี้
- **โปรแกรมตั้งค่า:** [Arduino-FFB-gui releases](https://github.com/ranenbg/Arduino-FFB-gui/releases)
- **ซอร์สโค้ดและเครดิต:** [README ของ repository](https://github.com/Sor76/Arduino-FFB-wheel#credits)

เอกสารนี้เป็นส่วนเสริมของ fork ไม่ได้เกี่ยวข้องหรือได้รับการรับรองจากผู้เขียนต้นฉบับ
