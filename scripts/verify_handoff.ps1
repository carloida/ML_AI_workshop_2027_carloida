param(
    [string]$QuantriskPath = '',
    [string]$ManagerialEconomicsPath = ''
)

$ErrorActionPreference = 'Stop'
$repositoryRoot = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$failures = [System.Collections.Generic.List[string]]::new()
$warnings = [System.Collections.Generic.List[string]]::new()

function Confirm-File {
    param([string]$RelativePath)
    $absolutePath = Join-Path $repositoryRoot $RelativePath
    if (-not (Test-Path -LiteralPath $absolutePath -PathType Leaf)) {
        $failures.Add("Missing required repository file: $RelativePath")
    }
}

$requiredFiles = @(
    'README.md',
    'PROJECT_HANDOFF.md',
    'AGENTS.md',
    'CLAUDE.md',
    'CHANGELOG.md',
    '.gitignore',
    '.env.example',
    '00_project_management\master_project_brief.md',
    '00_project_management\project_roadmap.md',
    '00_project_management\curriculum.md',
    '00_project_management\workshop_schedule.md',
    '00_project_management\decision_log.md',
    '00_project_management\dependencies.md',
    '00_project_management\risk_register.md',
    '00_project_management\deliverables_tracker.md',
    '01_academic_resources\quantitative_risk_management\source_analysis.md',
    '01_academic_resources\quantitative_risk_management\complete_lecture_analysis.md',
    '01_academic_resources\quantitative_risk_management\supporting_materials_analysis.md',
    '01_academic_resources\managerial_economics\source_analysis.md',
    '01_academic_resources\managerial_economics\complete_lecture_analysis.md',
    '01_academic_resources\managerial_economics\supporting_materials_analysis.md',
    '02_handoff\source_inventory.md',
    '02_handoff\transfer_checklist.md'
)

foreach ($requiredFile in $requiredFiles) {
    Confirm-File -RelativePath $requiredFile
}

$masterBriefPath = Join-Path $repositoryRoot '00_project_management\master_project_brief.md'
if (Test-Path -LiteralPath $masterBriefPath -PathType Leaf) {
    $expectedMasterBriefHash = '564AD76CD90047AB07F7D8B53927AFB5C0B4AA1F8CDC08F37FE8C322D9981B27'
    $actualMasterBriefHash = (Get-FileHash -LiteralPath $masterBriefPath -Algorithm SHA256).Hash
    if ($actualMasterBriefHash -ne $expectedMasterBriefHash) {
        $failures.Add("Master brief hash mismatch. Expected $expectedMasterBriefHash but found $actualMasterBriefHash")
    }
}

function Confirm-ExternalSource {
    param(
        [string]$Label,
        [string]$Path,
        [int]$MinimumFileCount,
        [string[]]$RequiredRelativeFiles
    )

    if ([string]::IsNullOrWhiteSpace($Path)) {
        $warnings.Add("$Label path was not supplied; committed analysis remains available, but original sources were not checked.")
        return
    }

    $resolvedPath = [IO.Path]::GetFullPath($Path)
    if (-not (Test-Path -LiteralPath $resolvedPath -PathType Container)) {
        $failures.Add("$Label folder does not exist: $resolvedPath")
        return
    }

    $fileCount = (Get-ChildItem -LiteralPath $resolvedPath -Recurse -File).Count
    if ($fileCount -lt $MinimumFileCount) {
        $failures.Add("$Label contains $fileCount files; expected at least $MinimumFileCount.")
    }

    foreach ($relativeFile in $RequiredRelativeFiles) {
        if (-not (Test-Path -LiteralPath (Join-Path $resolvedPath $relativeFile) -PathType Leaf)) {
            $failures.Add("$Label is missing required source: $relativeFile")
        }
    }
}

Confirm-ExternalSource `
    -Label 'QUANTRISK' `
    -Path $QuantriskPath `
    -MinimumFileCount 33 `
    -RequiredRelativeFiles @('week 1 prelecture.pdf', 'week 9 (1).pdf', 'week 10 (2).pdf', 'week 11 (1).pdf', 'week 12.pdf')

Confirm-ExternalSource `
    -Label 'BT5101 managerial economics' `
    -Path $ManagerialEconomicsPath `
    -MinimumFileCount 53 `
    -RequiredRelativeFiles @('L1.pdf', 'L2.pdf', 'L3.pdf', 'L4.pdf', 'L5.pdf', 'L6_DID.pdf', 'L7.pdf', 'L8.pdf', 'L9.pdf', 'L10.pdf')

$trackedFiles = @()
try {
    $trackedFiles = @(git -C $repositoryRoot ls-files 2>$null)
} catch {
    $warnings.Add('Git tracked-file scan could not be completed.')
}

$blockedTrackedPatterns = @(
    '(^|/)\.env$',
    '(^|/)credentials/',
    '(^|/)secrets/',
    '\.pem$',
    '\.key$'
)

foreach ($trackedFile in $trackedFiles) {
    foreach ($pattern in $blockedTrackedPatterns) {
        if ($trackedFile -match $pattern) {
            $failures.Add("Potential secret file is tracked: $trackedFile")
        }
    }
}

Write-Host "Repository root: $repositoryRoot"
Write-Host "Required repository files checked: $($requiredFiles.Count)"

foreach ($warning in $warnings) {
    Write-Warning $warning
}

if ($failures.Count -gt 0) {
    Write-Host ''
    Write-Host 'HANDOFF VERIFICATION FAILED' -ForegroundColor Red
    foreach ($failure in $failures) {
        Write-Host "- $failure" -ForegroundColor Red
    }
    exit 1
}

Write-Host ''
Write-Host 'HANDOFF VERIFICATION PASSED' -ForegroundColor Green
exit 0
