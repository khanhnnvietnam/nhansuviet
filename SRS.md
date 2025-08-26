# Đặc tả Yêu cầu Phần mềm (SRS)
## Hệ thống Quản lý Tuyển dụng Nhân Sự Việt

**Phiên bản: 1.0**

## 1. Giới thiệu

### 1.1. Mục đích
Tài liệu này mô tả chi tiết các yêu cầu chức năng và phi chức năng của Hệ thống Quản lý Tuyển dụng Nhân Sự Việt. Nó nhằm mục đích cung cấp một sự hiểu biết rõ ràng cho đội ngũ phát triển, kiểm thử và các bên liên quan về những gì hệ thống sẽ thực hiện.

### 1.2. Phạm vi
Hệ thống là một ứng dụng web để quản lý quy trình tuyển dụng, bao gồm:
- Hiển thị các vị trí tuyển dụng cho ứng viên.
- Cho phép ứng viên nộp hồ sơ trực tuyến.
- Cung cấp một bảng điều khiển quản trị được bảo vệ bằng đăng nhập cho bộ phận nhân sự để quản lý ứng viên, lên lịch phỏng vấn và theo dõi kết quả.
- Tự động hóa việc chuyển đổi ứng viên thành nhân viên, bao gồm việc tạo tài khoản đăng nhập.

Dữ liệu của ứng dụng được lưu trữ trong `localStorage` của trình duyệt cho mục đích demo.

### 1.3. Thuật ngữ & Viết tắt
- **HR**: Human Resources (Nhân sự)
- **Admin**: Quản trị viên hệ thống
- **CV**: Curriculum Vitae (Sơ yếu lý lịch)
- **UI**: User Interface (Giao diện người dùng)
- **AI**: Artificial Intelligence (Trí tuệ nhân tạo)
- **SRS**: Software Requirements Specification (Đặc tả Yêu cầu Phần mềm)

## 2. Mô tả tổng quan

Hệ thống được chia thành hai phần chính:
1.  **Giao diện công khai**: Dành cho các ứng viên tiềm năng, cho phép họ xem các công việc và nộp đơn.
2.  **Bảng điều khiển (Dashboard)**: Giao diện được bảo vệ bằng đăng nhập, dành cho người dùng nội bộ (Admin, HR, người phỏng vấn, quản lý) để quản lý toàn bộ quy trình tuyển dụng.

Hệ thống sử dụng trí tuệ nhân tạo để phân tích cú pháp CV, giúp tự động điền thông tin và nâng cao trải nghiệm người dùng.

## 3. Yêu cầu chức năng

### 3.1. Phân hệ Công khai (Public)
- **FR1 - Xem danh sách tin tuyển dụng**: Hệ thống phải hiển thị một trang danh sách tất cả các vị trí đang tuyển dụng. Mỗi tin phải hiển thị các thông tin cơ bản như: Chức danh, Phòng ban, Địa điểm, Loại hình công việc.
- **FR2 - Xem chi tiết tin tuyển dụng**: Người dùng có thể nhấp vào một tin tuyển dụng để xem trang ứng tuyển chi tiết.
- **FR3 - Nộp hồ sơ**:
    - **FR3.1**: Ứng viên phải có khả năng điền vào một biểu mẫu ứng tuyển bao gồm các trường: Họ và tên, Email, Số điện thoại.
    - **FR3.2**: Ứng viên phải có khả năng tải lên tệp CV của mình (chỉ chấp nhận định dạng PDF).
    - **FR3.3**: Hệ thống phải xác thực dữ liệu đầu vào của biểu mẫu (ví dụ: định dạng email, các trường bắt buộc).

### 3.2. Phân hệ Trí tuệ nhân tạo (AI)
- **FR4 - Trích xuất thông tin từ CV**:
    - **FR4.1**: Sau khi ứng viên tải CV lên, hệ thống phải sử dụng một flow AI (Genkit) để đọc và trích xuất các thông tin: Họ và tên, Email, Số điện thoại.
    - **FR4.2**: Các thông tin được trích xuất phải được tự động điền vào các trường tương ứng trên biểu mẫu ứng tuyển.
    - **FR4.3**: Ứng viên phải có quyền chỉnh sửa lại các thông tin đã được AI điền tự động.

### 3.3. Phân hệ Quản trị (Dashboard)
- **FR5 - Quản lý Người dùng và Phân quyền**:
    - **FR5.1 - Đăng nhập**: Hệ thống phải cung cấp một trang đăng nhập cho người dùng nội bộ. Người dùng phải nhập đúng tên đăng nhập để truy cập vào Bảng điều khiển. (Mật khẩu được bỏ qua trong phiên bản demo).
    - **FR5.2 - Đăng xuất**: Người dùng phải có khả năng đăng xuất khỏi hệ thống.
    - **FR5.3 - Phân quyền truy cập**: Hệ thống phải giới hạn quyền truy cập vào các chức năng dựa trên vai trò của người dùng (ví dụ: Admin, HR, Interviewer).
- **FR6 - Quản lý Ứng viên**:
    - **FR6.1**: Hệ thống phải hiển thị danh sách tất cả các ứng viên đã nộp hồ sơ và chưa được tuyển dụng.
    - **FR6.2**: HR có thể xem thông tin chi tiết của từng ứng viên, bao gồm thông tin liên lạc và CV đính kèm.
    - **FR6.3**: HR có thể thay đổi trạng thái của ứng viên thành "Đạt" hoặc "Không đạt".
    - **FR6.4**: Danh sách ứng viên phải hiển thị kết quả phỏng vấn ("Phỏng vấn: Đạt" hoặc "Phỏng vấn: Không đạt") nếu có.
- **FR7 - Lên lịch phỏng vấn**:
    - **FR7.1**: Đối với ứng viên có trạng thái "Đạt", HR phải có khả năng lên lịch phỏng vấn.
    - **FR7.2**: Biểu mẫu lên lịch phải cho phép chọn ngày, giờ và một hoặc nhiều người phỏng vấn từ danh sách nhân sự hiện có.
    - **FR7.3**: Sau khi lên lịch, trạng thái của ứng viên phải được cập nhật thành "Đã phỏng vấn".
- **FR8 - Quản lý Phỏng vấn**:
    - **FR8.1**: Hệ thống phải có một trang liệt kê tất cả các cuộc phỏng vấn đã được lên lịch.
    - **FR8.2**: Người phỏng vấn có thể truy cập vào một biểu mẫu để điền phiếu đánh giá sau phỏng vấn, bao gồm: Đánh giá kỹ năng chuyên môn, kỹ năng mềm và kết quả (Đạt/Không đạt).
    - **FR8.3**: Kết quả phỏng vấn phải được lưu lại và hiển thị trên trang chi tiết ứng viên.
- **FR9 - Thực hiện Tuyển dụng**:
    - **FR9.1**: Nếu ứng viên có kết quả phỏng vấn "Đạt", HR phải thấy một nút "Thực hiện tuyển dụng".
    - **FR9.2**: Khi nhấp vào nút này, hệ thống phải tự động:
        - Tạo một hồ sơ nhân viên mới trong hệ thống với vai trò "Nhân viên".
        - Tạo tài khoản đăng nhập (username và password) cho nhân viên mới.
        - Cập nhật trạng thái ứng viên thành "Đã tuyển dụng".
        - Chuyển hướng đến trang chi tiết nhân viên mới.
- **FR10 - Quản lý Nhân sự**:
    - **FR10.1**: Hệ thống phải có một trang để xem danh sách và thông tin chi tiết của tất cả nhân viên trong công ty.
    - **FR10.2**: Trang chi tiết nhân sự phải hiển thị thông tin tài khoản đăng nhập và mật khẩu của nhân viên đó.

## 4. Yêu cầu phi chức năng

- **NFR1 - Hiệu suất**: Thời gian tải trang không được vượt quá 3 giây trong điều kiện mạng thông thường. Phản hồi từ AI phải có chỉ báo tải để người dùng biết hệ thống đang xử lý.
- **NFR2 - Tính khả dụng (Usability)**:
    - Giao diện phải trực quan, dễ sử dụng cho cả ứng viên và người dùng quản trị.
    - Hệ thống phải có thiết kế đáp ứng (responsive), hoạt động tốt trên cả máy tính để bàn và thiết bị di động.
- **NFR3 - Khả năng tương thích**: Hệ thống phải tương thích với các trình duyệt web hiện đại như Chrome, Firefox, Safari, và Edge.
- **NFR4 - Lưu trữ dữ liệu**: Dữ liệu của ứng dụng (ứng viên, nhân viên, phỏng vấn) phải được lưu trữ bền bỉ trong `localStorage` của trình duyệt.
- **NFR5 - Bảo mật**: Phiên đăng nhập của người dùng phải được duy trì thông qua `localStorage`. Phiên bản hiện tại bỏ qua việc kiểm tra mật khẩu.
