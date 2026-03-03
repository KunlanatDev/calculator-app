# Calculator API

โปรเจกต์จัดการหน้าบ้านของระบบเครื่องคิดเลข เขียนด้วย Spring Boot และเชื่อมฐานข้อมูล PostgreSQL

## 1. วิธีรัน Database

เพื่อความสะดวก โปรเจกต์นี้จะจัดการ Database ผ่าน Docker นะคะ ในโฟลเดอร์นี้มีไฟล์ `docker-compose.yml` เตรียมไว้ให้แล้ว
แค่เปิด Terminal ไว้ที่โฟลเดอร์ `calculator-api` แล้วพิมพ์คำสั่งนี้:

```bash
cd calculator-api
docker compose up postgres -d
```

_(พอร์ตที่ใช้ตอนนี้เซ็ตไว้ที่ `5435` เพื่อไม่ให้ไปตีกับโปรเจกต์อื่น)_

## 2. วิธีรัน Migrate DB

```bash
make migrate-up
```

## 3. วิธีรันโปรเจกต์ API

**สำหรับ Mac/Linux:**

```bash
./mvnw spring-boot:run
```

**สำหรับ Windows:**

```bash
mvnw spring-boot:run
```

## 4. วิธีใช้งาน API (ยิง cURL)

ตัวแอปจะเปิดพอร์ตไว้ที่ `8080` ค่ะ เส้นที่เราใช้ทดสอบคือ `/api/calculate` (Method: POST)

**ตัวอย่าง Request (ยิงบวกเลข 15 กับ 5):**

```bash
curl -X POST http://localhost:8080/api/calculate \
  -H "Content-Type: application/json" \
  -d '{
    "expression": "15+5"
  }'
```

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

**ตัวอย่าง Request (ยิง History):**

```bash
curl --location 'http://localhost:8080/api/calculate/history'
```

**ตัวอย่าง Response ที่ได้กลับมา:**
ระบบจะคำนวณและประมวลผล กลับมาเป็น JSON หน้าตาแบบนี้:

```json
[
  {
    "id": 26,
    "result": 13.0,
    "expression": "3+2*5",
    "executionTime": 3,
    "createdAt": "2026-03-03T20:52:35.595201"
  }
]
```

## 5. วิธีใช้งาน Unit Test API
```bash
./mvnw test
```