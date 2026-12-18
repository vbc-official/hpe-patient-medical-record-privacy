import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "358",
  "slug": "hpe-patient-medical-record-privacy",
  "title": "Bảo mật hồ sơ bệnh án và dữ liệu sức khỏe nhạy cảm theo Luật BVDLCN 2025",
  "description": "Thiết lập cơ chế quản trị, phân quyền truy cập, mã hóa và quy trình đồng ý (Consent) cho hồ sơ bệnh án điện tử (EMR) và dữ liệu sức khỏe nhạy cảm tại phòng khám, bệnh viện theo quy định Bảo vệ dữ liệu cá nhân Việt Nam.",
  "category": "Y tế, Dược, Mỹ phẩm, TPCN & Giáo dục",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Luồng dữ liệu bệnh nhân (Data Flow)",
      "detail": "Bản đồ thu thập, lưu trữ, sử dụng và chia sẻ dữ liệu từ lúc đặt lịch, khám bệnh, xét nghiệm đến thanh toán bảo hiểm."
    },
    {
      "field": "Kiến trúc hệ thống HIS/EMR/CRM",
      "detail": "Thông tin máy chủ lưu trữ (On-premise hay Cloud trong nước/nước ngoài), cơ chế mã hóa và sao lưu dữ liệu."
    },
    {
      "field": "Danh sách bên thứ ba tiếp nhận dữ liệu",
      "detail": "Đơn vị xét nghiệm liên kết, công ty bảo hiểm, nhà cung cấp phần mềm HIS, cổng thanh toán, dịch vụ nhắn tin ZNS/SMS."
    },
    {
      "field": "Mẫu phiếu đồng ý & Quy chế nội bộ",
      "detail": "Các biểu mẫu thu thập thông tin bệnh nhân tại quầy tiếp đón hoặc trên app/web hiện hành."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Phân loại dữ liệu sức khỏe nhạy cảm và lập bản đồ dữ liệu",
      "actions": [
        "Liệt kê toàn bộ dữ liệu cá nhân nhạy cảm đang xử lý: chẩn đoán bệnh, kết quả xét nghiệm, hình ảnh y khoa, lịch sử điều trị, thông tin sinh trắc học.",
        "Xác định rõ mục đích xử lý hợp pháp cho từng loại dữ liệu (khám chữa bệnh bắt buộc vs hoạt động chăm sóc khách hàng/marketing)."
      ]
    },
    {
      "stepTitle": "Thiết kế cơ chế Đồng ý (Consent) và Thông báo quyền riêng tư",
      "actions": [
        "Tách bạch phiếu đồng ý xử lý dữ liệu khám chữa bệnh với phiếu đồng ý nhận tin quảng cáo/chăm sóc sau khám (không ép buộc tích chọn mặc định).",
        "Niêm yết Thông báo xử lý dữ liệu cá nhân rõ ràng tại quầy tiếp đón và trên ứng dụng đặt lịch, nêu rõ quyền truy cập, chỉnh sửa và rút lại sự đồng ý của bệnh nhân."
      ]
    },
    {
      "stepTitle": "Áp dụng kiểm soát kỹ thuật và phân quyền tối thiểu (Least Privilege)",
      "actions": [
        "Thiết lập phân quyền RBAC trên phần mềm HIS/EMR: lễ tân không xem được bệnh án chi tiết; bác sĩ chỉ xem bệnh án bệnh nhân mình phụ trách; ghi nhận Audit Log mọi lượt xem/tải bệnh án.",
        "Mã hóa dữ liệu nhạy cảm khi lưu trữ (Encryption at rest) và truyền tải (TLS 1.2/1.3); cấm chụp ảnh màn hình bệnh án gửi qua nhóm chat cá nhân."
      ]
    },
    {
      "stepTitle": "Lập Hồ sơ Đánh giá tác động (DPIA) và hợp đồng với bên thứ ba",
      "actions": [
        "Lập Hồ sơ đánh giá tác động xử lý dữ liệu cá nhân (DPIA) và Hồ sơ đánh giá tác động chuyển dữ liệu ra nước ngoài (nếu dùng Cloud server quốc tế) nộp Bộ Công an (A05) đúng thời hạn.",
        "Ký Phụ lục bảo vệ dữ liệu (DPA) với tất cả đối tác xét nghiệm, nhà cung cấp phần mềm HIS/CRM quy định rõ trách nhiệm bảo mật."
      ]
    },
    {
      "stepTitle": "Xây dựng quy trình ứng phó sự cố rò rỉ dữ liệu (Data Breach)",
      "actions": [
        "Ban hành quy trình xử lý sự cố: cô lập hệ thống, đánh giá phạm vi ảnh hưởng và gửi thông báo vi phạm tới cơ quan chuyên trách (A05) trong thời hạn luật định (thường <= 72 giờ).",
        "Đào tạo định kỳ cho bác sĩ, điều dưỡng, lễ tân về kỷ luật bảo mật thông tin người bệnh và chế tài xử lý vi phạm."
      ]
    }
  ],
  "rules": [
    "Nguyên tắc 3 KHÔNG trong bảo mật y tế: Không chia sẻ bệnh án qua mạng xã hội cá nhân - Không dùng chung tài khoản HIS/EMR - Không bán hoặc khai thác dữ liệu bệnh nhân cho mục đích quảng cáo khi chưa có Consent riêng.",
    "Thời hạn thông báo vi phạm dữ liệu cá nhân cho cơ quan quản lý nhà nước <= 72 giờ kể từ khi xảy ra hoặc phát hiện sự cố.",
    "Thời hạn lưu trữ hồ sơ bệnh án theo Luật Khám bệnh, chữa bệnh: Tối thiểu 10 năm (bệnh án thông thường), 15 năm (tai nạn lao động/sinh hoạt) và 20 năm (tâm thần/tử vong)."
  ],
  "pitfalls": [
    "Lễ tân hoặc bác sĩ chụp ảnh kết quả khám, hình ảnh nhạy cảm của bệnh nhân gửi qua Zalo/Messenger cá nhân hoặc đăng lên mạng xã hội làm case study khi chưa che danh tính và chưa có văn bản đồng ý.",
    "Sử dụng dữ liệu bệnh nhân để gửi tin nhắn quảng cáo dịch vụ mới mà không có sự đồng ý rõ ràng từ trước (Opt-in).",
    "Quên nộp Hồ sơ đánh giá tác động xử lý dữ liệu cá nhân (DPIA) lên cơ quan chuyên trách trong vòng 60 ngày kể từ ngày bắt đầu xử lý."
  ],
  "checklist": [
    "Bản đồ luồng dữ liệu sức khỏe nhạy cảm (Data Mapping) và ma trận phân quyền RBAC trên HIS/EMR.",
    "Mẫu Thông báo xử lý dữ liệu cá nhân và Phiếu đồng ý (Consent Form) chuẩn cho bệnh nhân.",
    "Bộ khung Hồ sơ Đánh giá tác động xử lý dữ liệu cá nhân (DPIA) và Phụ lục DPA với đối tác.",
    "Quy trình ứng phó sự cố rò rỉ dữ liệu y tế (72h) và tài liệu đào tạo bảo mật cho nhân viên."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
