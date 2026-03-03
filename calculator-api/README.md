# Calculator API

โปรเจกต์จัดการหน้าบ้านของระบบเครื่องคิดเลข เขียนด้วย Spring Boot และเชื่อมฐานข้อมูล PostgreSQL

## 1. วิธีรัน Database

เพื่อความสะดวก โปรเจกต์นี้จะจัดการ Database ผ่าน Docker นะครับ ในโฟลเดอร์นี้มีไฟล์ `docker-compose.yml` เตรียมไว้ให้แล้ว
แค่เปิด Terminal ไว้ที่โฟลเดอร์ `calculator-api` แล้วพิมพ์คำสั่งนี้:

```bash
docker compose up postgres -d
```

_(พอร์ตที่ใช้ตอนนี้เซ็ตไว้ที่ `5435` เพื่อไม่ให้ไปตีกับโปรเจกต์อื่น)_

## 2. วิธีรันโปรเจกต์ API

พอ Database ติดและขึ้น (Healthy) เรียบร้อย ก็มารันตัวแอปพลิเคชันได้เลย พิมพ์คำสั่งด้านล่างได้เลย:

**สำหรับ Mac/Linux:**

```bash
./mvnw spring-boot:run
```

**สำหรับ Windows:**

```bash
mvnw spring-boot:run
```

## 3. วิธีใช้งาน API (ยิง cURL)

ตัวแอปจะเปิดพอร์ตไว้ที่ `8080` ครับ เส้นที่เราใช้ทดสอบคือ `/api/calculate` (Method: POST)

**ตัวอย่าง Request (ยิงบวกเลข 15 กับ 5):**

```bash
curl -X POST http://localhost:8080/api/calculate \
  -H "Content-Type: application/json" \
  -d '{
    "a": 15,
    "b": 5,
    "operator": "+"
  }'
```

_Note: ตรง `operator` สามารถเปลี่ยนเป็น `+`, `-`, `_`, หรือ `/` ได้ตามต้องการเลยครับ\*

**ตัวอย่าง Response ที่ได้กลับมา:**
ระบบจะคำนวณและประมวลผล กลับมาเป็น JSON หน้าตาแบบนี้:

```json
{
  "result": 20.0,
  "executionTime": 0
}
```

- `result` คือผลลัพธ์
- `executionTime` คือเวลาที่ใช้ประมวลผล (หน่วยมิลลิวินาที)

ถ้ามีข้อสงสัย ทักมาถามเพิ่มได้ตลอดครับ!
