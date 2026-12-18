#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="358"
SKILL_SLUG="hpe-patient-medical-record-privacy"
REPO_URL="https://github.com/vbc-official/hpe-patient-medical-record-privacy.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Luồng dữ liệu bệnh nhân (Data Flow)" "Bản đồ thu thập, lưu trữ, sử dụng và chia sẻ dữ liệu từ lúc đặt lịch, khám bệnh, xét nghiệm đến thanh toán bảo hiểm."
  printf '  - %s: %s\n' "Kiến trúc hệ thống HIS/EMR/CRM" "Thông tin máy chủ lưu trữ (On-premise hay Cloud trong nước/nước ngoài), cơ chế mã hóa và sao lưu dữ liệu."
  printf '  - %s: %s\n' "Danh sách bên thứ ba tiếp nhận dữ liệu" "Đơn vị xét nghiệm liên kết, công ty bảo hiểm, nhà cung cấp phần mềm HIS, cổng thanh toán, dịch vụ nhắn tin ZNS/SMS."
  printf '  - %s: %s\n' "Mẫu phiếu đồng ý & Quy chế nội bộ" "Các biểu mẫu thu thập thông tin bệnh nhân tại quầy tiếp đón hoặc trên app/web hiện hành."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bản đồ luồng dữ liệu sức khỏe nhạy cảm (Data Mapping) và ma trận phân quyền RBAC trên HIS/EMR."
  printf '%s\n' "2. [ ] Mẫu Thông báo xử lý dữ liệu cá nhân và Phiếu đồng ý (Consent Form) chuẩn cho bệnh nhân."
  printf '%s\n' "3. [ ] Bộ khung Hồ sơ Đánh giá tác động xử lý dữ liệu cá nhân (DPIA) và Phụ lục DPA với đối tác."
  printf '%s\n' "4. [ ] Quy trình ứng phó sự cố rò rỉ dữ liệu y tế (72h) và tài liệu đào tạo bảo mật cho nhân viên."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
