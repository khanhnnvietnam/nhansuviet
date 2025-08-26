# Tài liệu Yêu cầu Người dùng (URD)
## Hệ thống Quản lý Tuyển dụng Nhân Sự Việt

**Phiên bản: 1.0**

## 1. Giới thiệu
Tài liệu này mô tả các yêu cầu của Hệ thống Quản lý Tuyển dụng Nhân Sự Việt từ góc độ của người dùng cuối. Nó tập trung vào các mục tiêu, nhu cầu và cách người dùng tương tác với hệ thống để hoàn thành công việc của họ.

## 2. Hồ sơ người dùng

### 2.1. Ứng viên (Candidate)
- **Mô tả**: Người tìm việc muốn ứng tuyển vào các vị trí mở của công ty.
- **Mục tiêu**:
    - Tìm kiếm và xem các cơ hội việc làm phù hợp.
    - Nộp hồ sơ một cách nhanh chóng và dễ dàng.
- **Kỹ năng kỹ thuật**: Cơ bản, quen thuộc với việc sử dụng web và điền biểu mẫu.

### 2.2. Chuyên viên Nhân sự (HR Specialist)
- **Mô tả**: Người chịu trách nhiệm chính trong việc quản lý quy trình tuyển dụng, từ sàng lọc hồ sơ đến sắp xếp phỏng vấn và tuyển dụng.
- **Mục tiêu**:
    - Quản lý tất cả các ứng viên một cách tập trung.
    - Nhanh chóng sàng lọc và đánh giá hồ sơ.
    - Tổ chức các buổi phỏng vấn một cách hiệu quả.
    - Theo dõi tiến trình của từng ứng viên.
    - Hoàn tất quy trình tuyển dụng và giới thiệu nhân viên mới.

### 2.3. Người phỏng vấn (Interviewer)
- **Mô tả**: Nhân viên hoặc quản lý được giao nhiệm vụ phỏng vấn ứng viên để đánh giá năng lực chuyên môn và sự phù hợp văn hóa.
- **Mục tiêu**:
    - Nắm được lịch phỏng vấn của mình.
    - Cung cấp đánh giá khách quan và chi tiết về ứng viên sau buổi phỏng vấn.

### 2.4. Quản trị viên (Admin)
- **Mô tả**: Người dùng có quyền cao nhất, chịu trách nhiệm quản lý toàn bộ hệ thống, bao gồm cả người dùng và cấu hình.
- **Mục tiêu**:
    - Giám sát toàn bộ hoạt động tuyển dụng.
    - Quản lý tài khoản và phân quyền cho người dùng nội bộ.
    - Thực hiện tất cả các chức năng của HR và các vai trò khác.

## 3. Trường hợp sử dụng (Use Cases)

### 3.1. UC-01: Ứng tuyển một vị trí
- **Người dùng**: Ứng viên
- **Kịch bản**:
    1. Ứng viên truy cập trang chủ của công ty.
    2. Ứng viên xem danh sách các vị trí đang tuyển dụng.
    3. Ứng viên chọn một vị trí và nhấp vào nút "Ứng tuyển ngay".
    4. Ứng viên được chuyển đến trang ứng tuyển.
    5. Ứng viên tải lên CV định dạng PDF của mình.
    6. Hệ thống tự động điền tên, email, và số điện thoại vào biểu mẫu.
    7. Ứng viên kiểm tra lại thông tin, chỉnh sửa nếu cần và xác nhận.
    8. Ứng viên nhấn nút "Nộp hồ sơ".
    9. Hệ thống hiển thị thông báo nộp hồ sơ thành công.

### 3.2. UC-02: Sàng lọc và Duyệt hồ sơ
- **Người dùng**: Chuyên viên Nhân sự (HR)
- **Điều kiện tiên quyết**: HR đã đăng nhập vào hệ thống.
- **Kịch bản**:
    1. HR vào trang "Quản lý ứng viên".
    2. HR thấy một danh sách các ứng viên mới với trạng thái "Chờ duyệt".
    3. HR nhấp vào một ứng viên để xem thông tin chi tiết và CV đính kèm.
    4. Dựa trên thông tin, HR quyết định duyệt hoặc loại hồ sơ.
    5. HR nhấp vào nút "Duyệt hồ sơ" (trạng thái chuyển sang "Đạt") hoặc "Loại hồ sơ" (trạng thái chuyển sang "Không đạt").

### 3.3. UC-03: Lên lịch và Thực hiện phỏng vấn
- **Người dùng**: Chuyên viên Nhân sự (HR), Người phỏng vấn
- **Điều kiện tiên quyết**: Người dùng đã đăng nhập vào hệ thống.
- **Kịch bản**:
    1. **(HR)**: Đối với ứng viên có trạng thái "Đạt", HR nhấp vào nút "Lên lịch phỏng vấn" trên trang chi tiết.
    2. **(HR)**: Một hộp thoại hiện ra. HR chọn ngày, giờ và chọn một hoặc nhiều người trong danh sách nhân sự để tham gia phỏng vấn.
    3. **(HR)**: HR xác nhận lịch. Trạng thái ứng viên chuyển thành "Đã phỏng vấn".
    4. **(Người phỏng vấn)**: Người phỏng vấn vào trang "Lịch phỏng vấn" để xem các buổi phỏng vấn được giao.
    5. **(Người phỏng vấn)**: Sau khi phỏng vấn xong, người phỏng vấn vào hệ thống, tìm đến buổi phỏng vấn tương ứng và nhấp vào "Điền phiếu".
    6. **(Người phỏng vấn)**: Người phỏng vấn điền các đánh giá và đưa ra kết luận "Đạt" hoặc "Không đạt", sau đó lưu lại.

### 3.4. UC-04: Tuyển dụng nhân viên mới
- **Người dùng**: Chuyên viên Nhân sự (HR)
- **Điều kiện tiên quyết**: HR đã đăng nhập vào hệ thống.
- **Kịch bản**:
    1. HR vào trang chi tiết của một ứng viên đã phỏng vấn với kết quả là "Đạt".
    2. HR thấy và nhấp vào nút "Thực hiện tuyển dụng".
    3. Hệ thống tự động tạo một hồ sơ nhân viên mới và một tài khoản đăng nhập.
    4. Trạng thái của ứng viên được cập nhật thành "Đã tuyển dụng".
    5. HR được chuyển đến trang chi tiết của nhân viên mới, nơi có thể xem thông tin tài khoản để cung cấp cho họ.
    6. HR vào trang "Nhân sự" và thấy nhân viên mới đã có trong danh sách.
