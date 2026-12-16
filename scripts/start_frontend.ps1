param(
    [int]$Port = 8080
)

$ErrorActionPreference = "Stop"
$sitePath = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot "..\site"))
$serverScript = Join-Path $PSScriptRoot "serve_frontend.py"
$indexPath = Join-Path $sitePath "index.html"

if (-not (Test-Path -LiteralPath $indexPath -PathType Leaf)) {
    throw "Frontend entry point was not found: $indexPath"
}

function Test-CurrentPreview([int]$Candidate) {
    try {
        $url = "http://127.0.0.1:$Candidate/index.html?probe=$([guid]::NewGuid().ToString('N'))"
        $response = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 2
        if ($response.StatusCode -ne 200 -or $response.Headers["Cache-Control"] -notmatch "no-store") {
            return $false
        }
        $sha = [System.Security.Cryptography.SHA256]::Create()
        try {
            $expected = [BitConverter]::ToString($sha.ComputeHash([System.IO.File]::ReadAllBytes($indexPath)))
            $received = [BitConverter]::ToString($sha.ComputeHash($response.RawContentStream.ToArray()))
            return $expected -eq $received
        }
        finally {
            $sha.Dispose()
        }
    }
    catch {
        return $false
    }
}

function Test-PortOccupied([int]$Candidate) {
    $client = New-Object System.Net.Sockets.TcpClient
    try {
        $client.Connect("127.0.0.1", $Candidate)
        return $true
    }
    catch {
        return $false
    }
    finally {
        $client.Dispose()
    }
}

$python = Get-Command python -ErrorAction SilentlyContinue
if (-not $python) {
    $python = Get-Command py -ErrorAction SilentlyContinue
}
if (-not $python) {
    throw "Python was not found. Install Python 3.11+ and ensure 'py' or 'python' is on PATH."
}

$activePort = $null
for ($candidate = $Port; $candidate -lt ($Port + 10); $candidate++) {
    if (Test-CurrentPreview $candidate) {
        $activePort = $candidate
        break
    }
    if (Test-PortOccupied $candidate) {
        continue
    }

    Start-Process `
        -FilePath $python.Source `
        -ArgumentList ("-u `"{0}`" --port {1}" -f $serverScript, $candidate) `
        -WorkingDirectory $sitePath `
        -WindowStyle Hidden

    for ($attempt = 0; $attempt -lt 12; $attempt++) {
        Start-Sleep -Milliseconds 250
        if (Test-CurrentPreview $candidate) {
            $activePort = $candidate
            break
        }
    }
    if ($null -ne $activePort) {
        break
    }
    throw "Workshop server did not start on port $candidate."
}

if ($null -eq $activePort) {
    throw "No available workshop preview port was found between $Port and $($Port + 9)."
}

$launchTime = [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
Start-Process "http://127.0.0.1:$activePort/index.html?launch=$launchTime"
