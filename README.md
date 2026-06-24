# Employee System Laravel

CRUD nhân viên (id, name) - Laravel + React + MySQL.

## Cài đặt Backend

```bash
cd employee-system-laravel
composer install
cp .env.example .env
php artisan key:generate
```

Tạo database MySQL:
```sql
CREATE DATABASE employee_system;
```

Chạy migration và seed:
```bash
php artisan migrate
php artisan db:seed
```

Khởi động server:
```bash
php artisan serve
```

## Cài đặt Frontend

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

| Method | URL | Mô tả |
|--------|-----|--------|
| GET | /api/employees | Lấy tất cả nhân viên |
| POST | /api/employees | Thêm nhân viên (body: `{name}`) |
| GET | /api/employees/{id} | Lấy 1 nhân viên |
| PUT | /api/employees/{id} | Sửa nhân viên (body: `{name}`) |
| DELETE | /api/employees/{id} | Xóa nhân viên |
