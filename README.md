# QUẢN LÝ CHẤM CÔNG (QLCC)

## GIỚI THIỆU
Hệ thống quản lý chấm công toàn diện giúp theo dõi và quản lý thời gian làm việc của nhân viên.

## TÍNH NĂNG CHÍNH

### Quản lý nhân viên
- Thêm, sửa, xóa thông tin nhân viên
- Phân loại theo phòng ban, chức vụ
- Quản lý trạng thái làm việc 

### Chấm công
- Check-in/Check-out trực tuyến
- Theo dõi lịch sử chấm công
- Đánh dấu trạng thái 
- Lịch điểm danh trực quan

### Báo cáo & Thống kê
- Báo cáo chấm công theo thời gian
- Thống kê giờ làm, tăng ca
- Export dữ liệu (PDF, Excel)
- Dashboard tổng quan

### Bảo mật & Phân quyền
- Đăng nhập đa vai trò 
- Phân quyền truy cập tính năng
- Quản lý phiên đăng nhập

## CÔNG NGHỆ SỬ DỤNG

- **Frontend**: React 18, TypeScript
- **Styling**: CSS Modules / Styled Components
- **State Management**: React Hooks + Context API
- **HTTP Client**: Axios
- **Build Tool**: Create React App
npm run
- # Cấu trúc 1 module
```plaintext
src/pages/qlcc/
├── components/             # QLCC specific components
│   ├── FormCreateUpdate.tsx
│   ├── TableColumn.tsx
│   ├── Filter.tsx
│   └── index.ts
├── hooks/                  # QLCC specific hooks
│   ├── useFilterAction.ts
│   ├── useFormAction.ts
│   ├── useTableAction.ts
│   └── index.ts
├── types/                  # QLCC specific types
│   └── index.ts
├── services/               # QLCC specific services
│   └── index.ts
├── QLCCPage.tsx            # Main QLCC page
└── index.ts
```



