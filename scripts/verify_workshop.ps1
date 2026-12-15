$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$files = @(
    'README.md',
    '03_workshop\README.md',
    '03_workshop\module_01_ml_fundamentals.md',
    '03_workshop\module_02_agentic_ai_fundamentals.md',
    '04_labs\ml_fundamentals\linear_regression.py',
    '04_labs\agentic_ai\agent_workflow.py'
)

foreach ($relative in $files) {
    $path = Join-Path $root $relative
    if (-not (Test-Path -LiteralPath $path)) { throw "Missing required file: $relative" }
}

python (Join-Path $root '04_labs\ml_fundamentals\linear_regression.py') | Out-Null
python (Join-Path $root '04_labs\agentic_ai\agent_workflow.py') | Out-Null
Write-Output 'Workshop structure and dependency-free labs verified.'
