# Nhân Sự Việt - Hệ thống Quản lý Tuyển dụng (HRM)

Đây là một dự án ứng dụng web được xây dựng bằng Next.js, mô phỏng một hệ thống quản lý tuyển dụng nhân sự toàn diện. Ứng dụng cho phép các nhà tuyển dụng đăng tin, quản lý ứng viên, lên lịch phỏng vấn và chuyển ứng viên thành nhân viên một cách tự động.

## ✨ Tính năng chính

- **Trang tuyển dụng công khai**: Hiển thị danh sách các vị trí đang tuyển dụng cho ứng viên tiềm năng.
- **Nộp hồ sơ trực tuyến**: Ứng viên có thể dễ dàng ứng tuyển và tải lên CV (dưới dạng PDF).
- **Trích xuất thông tin bằng AI**: Tự động phân tích CV của ứng viên bằng AI (sử dụng Genkit) để điền thông tin vào biểu mẫu, tiết kiệm thời gian cho ứng viên.
- **Đăng nhập và Phân quyền**: Hệ thống yêu cầu đăng nhập đối với người dùng nội bộ (Nhân sự, Quản lý, Admin).
- **Bảng điều khiển (Dashboard) cho nhà tuyển dụng**:
    - **Tổng quan**: Xem các số liệu thống kê chính về tuyển dụng.
    - **Quản lý ứng viên**: Xem danh sách ứng viên, lọc, xem chi tiết và cập nhật trạng thái (Chờ duyệt, Đạt, Không đạt).
    - **Lên lịch phỏng vấn**: Đặt lịch phỏng vấn với ngày, giờ cụ thể và chỉ định một hoặc nhiều người phỏng vấn từ danh sách nhân sự.
    - **Quản lý phỏng vấn**: Theo dõi các cuộc phỏng vấn sắp tới, điền và xem lại phiếu đánh giá sau phỏng vấn.
    - **Thực hiện tuyển dụng**: Tự động chuyển ứng viên đạt yêu cầu thành nhân viên chỉ bằng một cú nhấp chuột.
    - **Quản lý nhân sự**: Xem danh sách nhân viên và thông tin chi tiết, bao gồm cả tài khoản đăng nhập được tạo tự động để cấp cho nhân viên mới.
- **Lưu trữ dữ liệu linh hoạt**: Sử dụng `localStorage` của trình duyệt để mô phỏng cơ sở dữ liệu, giúp ứng dụng có thể chạy độc lập mà không cần backend phức tạp.
- **Giao diện hiện đại và đáp ứng**: Được xây dựng với ShadCN UI và Tailwind CSS, đảm bảo trải nghiệm người dùng tốt trên mọi thiết bị.

## 🚀 Công nghệ sử dụng

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Ngôn ngữ**: [TypeScript](https://www.typescriptlang.org/)
- **Giao diện người dùng (UI)**: [React](https://reactjs.org/), [ShadCN UI](https://ui.shadcn.com/), [Tailwind CSS](https://tailwindcss.com/)
- **Quản lý biểu mẫu**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)
- **Trí tuệ nhân tạo (AI)**: [Genkit](https://firebase.google.com/docs/genkit) (for Google AI)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🏁 Bắt đầu

### Yêu cầu tiên quyết

- [Node.js](https://nodejs.org/en/) (phiên bản 18.x trở lên)
- [npm](https://www.npmjs.com/) hoặc [yarn](https://yarnpkg.com/)

### Cài đặt

1.  Sao chép (clone) repository về máy của bạn:
    ```bash
    git clone <repository_url>
    ```

2.  Di chuyển vào thư mục dự án:
    ```bash
    cd <project_folder>
    ```

3.  Cài đặt các gói phụ thuộc:
    ```bash
    npm install
    ```

### Chạy ứng dụng

1.  Để chạy máy chủ phát triển (development server):
    ```bash
    npm run dev
    ```

2.  Mở trình duyệt và truy cập vào `http://localhost:9002` để xem ứng dụng.

### Tài khoản đăng nhập (Demo)
Bạn có thể sử dụng các tài khoản sau để đăng nhập vào bảng điều khiển qua trang `/login` hoặc `/login/nhanvien`.
*(Lưu ý: Trong phiên bản hiện tại, việc kiểm tra mật khẩu đã được bỏ qua để tiện cho việc demo.)*

| Họ và tên | Tên đăng nhập | Mật khẩu | Vai trò |
| :--- | :--- | :--- | :--- |
| Admin | `admin` | `admin123` | Admin |
| Nguyễn Văn An | `nguyenvanan` | `123456` | Giám đốc |
| Trần Thị Bích | `tranthibich` | `123456` | Trưởng phòng |
| Lê Văn Cường | `levancuong` | `123456` | Interviewer |
| Phạm Thị Dung | `phamthidung` | `123456` | Interviewer |
| Hoàng Văn E | `hoangvane` | `123456` | HR |
| Vũ Thị F | `vuthif` | `123456` | Nhân viên |
| Nguyễn Chí Đan | `nguyenchidan` | `123456` | Nhân viên |


### Cấu trúc thư mục

```
/
├── src/
│   ├── app/                # Các trang và tuyến đường (routes) của ứng dụng
│   │   ├── (public)/       # Các trang công khai (trang chủ, ứng tuyển)
│   │   └── dashboard/      # Các trang trong bảng điều khiển quản trị
│   ├── components/         # Các thành phần React tái sử dụng
│   │   └── ui/             # Các thành phần giao diện từ ShadCN
│   ├── lib/                # Các hàm tiện ích, API giả và định nghĩa kiểu dữ liệu
│   │   ├── api.ts          # Logic truy cập dữ liệu (localStorage)
│   │   ├── data.ts         # Dữ liệu mẫu ban đầu
│   │   └── types.ts        # Các định nghĩa kiểu TypeScript
│   ├── ai/                 # Các flow và cấu hình liên quan đến Genkit AI
│   └── hooks/              # Các React hooks tùy chỉnh
└── package.json            # Các gói phụ thuộc và scripts của dự án
```
