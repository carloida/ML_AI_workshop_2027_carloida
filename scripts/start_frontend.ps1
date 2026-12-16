param(
    [int]$Port = 8080
)

$ErrorActionPreference = "Stop"
$sitePath = Join-Path $PSScriptRoot "..\site"
$sitePath = [System.IO.Path]::GetFullPath($sitePath)
$url = "http://127.0.0.1:$Port/"

if (-not (Test-Path -LiteralPath $sitePath -PathType Container)) {
    throw "Frontend directory was not found: $sitePath"
}

# Reuse an existing preview server when possible. This makes the shortcut safe
# to click repeatedly during the workshop.
try {
    $probe = Invoke-WebRequest -Uri ($url + "index.html") -UseBasicParsing -TimeoutSec 1
    if ($probe.StatusCode -ge 200 -and $probe.StatusCode -lt 400) {
        Start-Process $url
        exit 0
    }
}
catch {
    # No server is listening yet; start one below.
}

$python = Get-Command python -ErrorAction SilentlyContinue
if (-not $python) {
    $python = Get-Command py -ErrorAction SilentlyContinue
}
if (-not $python) {
    throw "Python was not found. Install Python 3.11+ and ensure 'py' or 'python' is on PATH."
}

Start-Process `
    -FilePath $python.Source `
    -ArgumentList ("-m http.server {0} --bind 127.0.0.1 --directory `"{1}`"" -f $Port, $sitePath) `
    -WorkingDirectory $sitePath `
    -WindowStyle Hidden

Start-Sleep -Milliseconds 700
Start-Process $url
