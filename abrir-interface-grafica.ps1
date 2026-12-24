$ErrorActionPreference = "Stop"
$RootDir = Split-Path -Parent $PSScriptRoot
Set-Location $RootDir

$PythonCmd = Get-Command python -ErrorAction SilentlyContinue
if (-not $PythonCmd) {
  $PythonCmd = Get-Command python3 -ErrorAction SilentlyContinue
}
if (-not $PythonCmd) {
  Write-Error "Python nao encontrado. Instale o Python 3 no Windows 11 e rode novamente."
}

& $PythonCmd.Source (Join-Path $RootDir "build\gui_builder.py")
