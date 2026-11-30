# Tạo lối tắt "Hoc Han Ngu" trên Desktop trỏ tới MoUngDung.bat
$appDir = Split-Path -Parent $PSScriptRoot
$desktop = [Environment]::GetFolderPath('Desktop')
$s = (New-Object -ComObject WScript.Shell).CreateShortcut((Join-Path $desktop 'Hoc Han Ngu.lnk'))
$s.TargetPath = Join-Path $appDir 'MoUngDung.bat'
$s.WorkingDirectory = $appDir
$s.WindowStyle = 7   # chạy thu nhỏ, không hiện cửa sổ đen
$icon = Join-Path $appDir 'icon.ico'
if (Test-Path $icon) { $s.IconLocation = $icon }
else {
  $edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
  if (Test-Path $edge) { $s.IconLocation = "$edge,0" }
}
$s.Save()
Write-Host "Da tao loi tat 'Hoc Han Ngu' tren Desktop."
