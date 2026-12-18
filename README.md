# Bảo mật hồ sơ bệnh án và dữ liệu sức khỏe nhạy cảm theo Luật BVDLCN 2025

> **Nhóm chuyên môn:** Y tế, Dược, Mỹ phẩm, TPCN & Giáo dục | **Kho độc lập:** `vbc-official/hpe-patient-medical-record-privacy` | **Giấy phép:** MIT

Thiết lập cơ chế quản trị, phân quyền truy cập, mã hóa và quy trình đồng ý (Consent) cho hồ sơ bệnh án điện tử (EMR) và dữ liệu sức khỏe nhạy cảm tại phòng khám, bệnh viện theo quy định Bảo vệ dữ liệu cá nhân Việt Nam.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Bảo mật hồ sơ bệnh án và dữ liệu sức khỏe nhạy cảm theo Luật BVDLCN 2025** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Bệnh viện, phòng khám hoặc ứng dụng Telehealth triển khai hệ thống Hồ sơ bệnh án điện tử (EMR) và cần tuân thủ quy định bảo vệ dữ liệu cá nhân nhạy cảm.
- Cần lập Hồ sơ đánh giá tác động xử lý dữ liệu cá nhân (DPIA) và quy trình xử lý sự cố rò rỉ dữ liệu bệnh nhân.
- Cần rà soát quy trình chia sẻ dữ liệu sức khỏe cho bên thứ ba (bảo hiểm, xét nghiệm đối tác, phần mềm CRM/CSKH).

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `hpe-patient-medical-record-privacy` để thực hiện: Bảo mật hồ sơ bệnh án và dữ liệu sức khỏe nhạy cảm theo Luật BVDLCN 2025."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Bảo mật hồ sơ bệnh án và dữ liệu sức khỏe nhạy cảm theo Luật BVDLCN 2025."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Bảo mật hồ sơ bệnh án và dữ liệu sức khỏe nhạy cảm theo Luật BVDLCN 2025."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 & Nghị định 356/2025/NĐ-CP (hiệu lực từ 01/01/2026) về nhóm dữ liệu cá nhân nhạy cảm - thông tin sức khỏe.
- Luật Khám bệnh, chữa bệnh 15/2023/QH15 (quy định về bảo mật thông tin người bệnh và hồ sơ bệnh án).
- Thông tư 46/2018/TT-BYT (và các văn bản thay thế/bổ sung) quy định về hồ sơ bệnh án điện tử và Thông tư 54/2017/TT-BYT về bộ tiêu chí ứng dụng CNTT tại cơ sở khám chữa bệnh.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Luồng dữ liệu bệnh nhân (Data Flow)** | Bản đồ thu thập, lưu trữ, sử dụng và chia sẻ dữ liệu từ lúc đặt lịch, khám bệnh, xét nghiệm đến thanh toán bảo hiểm. |
| **Kiến trúc hệ thống HIS/EMR/CRM** | Thông tin máy chủ lưu trữ (On-premise hay Cloud trong nước/nước ngoài), cơ chế mã hóa và sao lưu dữ liệu. |
| **Danh sách bên thứ ba tiếp nhận dữ liệu** | Đơn vị xét nghiệm liên kết, công ty bảo hiểm, nhà cung cấp phần mềm HIS, cổng thanh toán, dịch vụ nhắn tin ZNS/SMS. |
| **Mẫu phiếu đồng ý & Quy chế nội bộ** | Các biểu mẫu thu thập thông tin bệnh nhân tại quầy tiếp đón hoặc trên app/web hiện hành. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Luồng dữ liệu bệnh nhân (Data Flow)": "<Bản đồ thu thập, lưu trữ, sử dụng và chia sẻ dữ >",
  "Kiến trúc hệ thống HIS/EMR/CRM": "<Thông tin máy chủ lưu trữ (On-premise hay Cloud >",
  "Danh sách bên thứ ba tiếp nhận dữ liệu": "<Đơn vị xét nghiệm liên kết, công ty bảo hiểm, nh>",
  "Mẫu phiếu đồng ý & Quy chế nội bộ": "<Các biểu mẫu thu thập thông tin bệnh nhân tại qu>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Phân loại dữ liệu sức khỏe nhạy cảm và lập bản đồ dữ liệu
  - Liệt kê toàn bộ dữ liệu cá nhân nhạy cảm đang xử lý: chẩn đoán bệnh, kết quả xét nghiệm, hình ảnh y khoa, lịch sử điều trị, thông tin sinh trắc học.
  - Xác định rõ mục đích xử lý hợp pháp cho từng loại dữ liệu (khám chữa bệnh bắt buộc vs hoạt động chăm sóc khách hàng/marketing).

### Bước 2: Thiết kế cơ chế Đồng ý (Consent) và Thông báo quyền riêng tư
  - Tách bạch phiếu đồng ý xử lý dữ liệu khám chữa bệnh với phiếu đồng ý nhận tin quảng cáo/chăm sóc sau khám (không ép buộc tích chọn mặc định).
  - Niêm yết Thông báo xử lý dữ liệu cá nhân rõ ràng tại quầy tiếp đón và trên ứng dụng đặt lịch, nêu rõ quyền truy cập, chỉnh sửa và rút lại sự đồng ý của bệnh nhân.

### Bước 3: Áp dụng kiểm soát kỹ thuật và phân quyền tối thiểu (Least Privilege)
  - Thiết lập phân quyền RBAC trên phần mềm HIS/EMR: lễ tân không xem được bệnh án chi tiết; bác sĩ chỉ xem bệnh án bệnh nhân mình phụ trách; ghi nhận Audit Log mọi lượt xem/tải bệnh án.
  - Mã hóa dữ liệu nhạy cảm khi lưu trữ (Encryption at rest) và truyền tải (TLS 1.2/1.3); cấm chụp ảnh màn hình bệnh án gửi qua nhóm chat cá nhân.

### Bước 4: Lập Hồ sơ Đánh giá tác động (DPIA) và hợp đồng với bên thứ ba
  - Lập Hồ sơ đánh giá tác động xử lý dữ liệu cá nhân (DPIA) và Hồ sơ đánh giá tác động chuyển dữ liệu ra nước ngoài (nếu dùng Cloud server quốc tế) nộp Bộ Công an (A05) đúng thời hạn.
  - Ký Phụ lục bảo vệ dữ liệu (DPA) với tất cả đối tác xét nghiệm, nhà cung cấp phần mềm HIS/CRM quy định rõ trách nhiệm bảo mật.

### Bước 5: Xây dựng quy trình ứng phó sự cố rò rỉ dữ liệu (Data Breach)
  - Ban hành quy trình xử lý sự cố: cô lập hệ thống, đánh giá phạm vi ảnh hưởng và gửi thông báo vi phạm tới cơ quan chuyên trách (A05) trong thời hạn luật định (thường <= 72 giờ).
  - Đào tạo định kỳ cho bác sĩ, điều dưỡng, lễ tân về kỷ luật bảo mật thông tin người bệnh và chế tài xử lý vi phạm.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Nguyên tắc 3 KHÔNG trong bảo mật y tế: Không chia sẻ bệnh án qua mạng xã hội cá nhân - Không dùng chung tài khoản HIS/EMR - Không bán hoặc khai thác dữ liệu bệnh nhân cho mục đích quảng cáo khi chưa có Consent riêng.
- Thời hạn thông báo vi phạm dữ liệu cá nhân cho cơ quan quản lý nhà nước <= 72 giờ kể từ khi xảy ra hoặc phát hiện sự cố.
- Thời hạn lưu trữ hồ sơ bệnh án theo Luật Khám bệnh, chữa bệnh: Tối thiểu 10 năm (bệnh án thông thường), 15 năm (tai nạn lao động/sinh hoạt) và 20 năm (tâm thần/tử vong).

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Lễ tân hoặc bác sĩ chụp ảnh kết quả khám, hình ảnh nhạy cảm của bệnh nhân gửi qua Zalo/Messenger cá nhân hoặc đăng lên mạng xã hội làm case study khi chưa che danh tính và chưa có văn bản đồng ý.
- [!] Sử dụng dữ liệu bệnh nhân để gửi tin nhắn quảng cáo dịch vụ mới mà không có sự đồng ý rõ ràng từ trước (Opt-in).
- [!] Quên nộp Hồ sơ đánh giá tác động xử lý dữ liệu cá nhân (DPIA) lên cơ quan chuyên trách trong vòng 60 ngày kể từ ngày bắt đầu xử lý.

### Checklist đầu ra bắt buộc
- [ ] Bản đồ luồng dữ liệu sức khỏe nhạy cảm (Data Mapping) và ma trận phân quyền RBAC trên HIS/EMR.
- [ ] Mẫu Thông báo xử lý dữ liệu cá nhân và Phiếu đồng ý (Consent Form) chuẩn cho bệnh nhân.
- [ ] Bộ khung Hồ sơ Đánh giá tác động xử lý dữ liệu cá nhân (DPIA) và Phụ lục DPA với đối tác.
- [ ] Quy trình ứng phó sự cố rò rỉ dữ liệu y tế (72h) và tài liệu đào tạo bảo mật cho nhân viên.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/hpe-patient-medical-record-privacy.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\hpe-patient-medical-record-privacy` (Windows) hoặc `~/.gemini/config/plugins/hpe-patient-medical-record-privacy` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/hpe-patient-medical-record-privacy/` vào `.agents/skills/hpe-patient-medical-record-privacy` hoặc `.claude/skills/hpe-patient-medical-record-privacy`.

### Cấu trúc tệp trong Repository
```text
hpe-patient-medical-record-privacy/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/hpe-patient-medical-record-privacy/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
