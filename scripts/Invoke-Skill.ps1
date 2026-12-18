<#
.SYNOPSIS
PowerShell runner for standalone skill repository hpe-patient-medical-record-privacy.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/hpe-patient-medical-record-privacy'
)

$ErrorActionPreference = 'Stop'
$SkillId = '358'
$SkillSlug = 'hpe-patient-medical-record-privacy'
$RepoUrl = 'https://github.com/vbc-official/hpe-patient-medical-record-privacy.git'

$RequiredInputs = @(
    @{ Field = 'Luồng dữ liệu bệnh nhân (Data Flow)'; Detail = 'Bản đồ thu thập, lưu trữ, sử dụng và chia sẻ dữ liệu từ lúc đặt lịch, khám bệnh, xét nghiệm đến thanh toán bảo hiểm.' },
    @{ Field = 'Kiến trúc hệ thống HIS/EMR/CRM'; Detail = 'Thông tin máy chủ lưu trữ (On-premise hay Cloud trong nước/nước ngoài), cơ chế mã hóa và sao lưu dữ liệu.' },
    @{ Field = 'Danh sách bên thứ ba tiếp nhận dữ liệu'; Detail = 'Đơn vị xét nghiệm liên kết, công ty bảo hiểm, nhà cung cấp phần mềm HIS, cổng thanh toán, dịch vụ nhắn tin ZNS/SMS.' },
    @{ Field = 'Mẫu phiếu đồng ý & Quy chế nội bộ'; Detail = 'Các biểu mẫu thu thập thông tin bệnh nhân tại quầy tiếp đón hoặc trên app/web hiện hành.' }
)
$Checklist = @(
    'Bản đồ luồng dữ liệu sức khỏe nhạy cảm (Data Mapping) và ma trận phân quyền RBAC trên HIS/EMR.',
    'Mẫu Thông báo xử lý dữ liệu cá nhân và Phiếu đồng ý (Consent Form) chuẩn cho bệnh nhân.',
    'Bộ khung Hồ sơ Đánh giá tác động xử lý dữ liệu cá nhân (DPIA) và Phụ lục DPA với đối tác.',
    'Quy trình ứng phó sự cố rò rỉ dữ liệu y tế (72h) và tài liệu đào tạo bảo mật cho nhân viên.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Bảo mật hồ sơ bệnh án và dữ liệu sức khỏe nhạy cảm theo Luật BVDLCN 2025'
            Category = 'Y tế, Dược, Mỹ phẩm, TPCN & Giáo dục'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
