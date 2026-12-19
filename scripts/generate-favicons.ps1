Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$sourcePath = Join-Path $root 'public\brand\brandnurtive-mark.png'
$publicPath = Join-Path $root 'public'
$source = [System.Drawing.Bitmap]::FromFile($sourcePath)
$working = New-Object System.Drawing.Bitmap($source.Width, $source.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$graphics = [System.Drawing.Graphics]::FromImage($working)
$graphics.DrawImageUnscaled($source, 0, 0)
$graphics.Dispose()
$source.Dispose()

# Remove only navy pixels connected to the outer edge, preserving the enclosed navy N.
$visited = New-Object 'bool[,]' $working.Width, $working.Height
$queue = [System.Collections.Generic.Queue[System.Drawing.Point]]::new()
for ($x = 0; $x -lt $working.Width; $x++) { $queue.Enqueue([System.Drawing.Point]::new($x, 0)); $queue.Enqueue([System.Drawing.Point]::new($x, $working.Height - 1)) }
for ($y = 0; $y -lt $working.Height; $y++) { $queue.Enqueue([System.Drawing.Point]::new(0, $y)); $queue.Enqueue([System.Drawing.Point]::new($working.Width - 1, $y)) }
while ($queue.Count -gt 0) {
  $point = $queue.Dequeue()
  if ($point.X -lt 0 -or $point.Y -lt 0 -or $point.X -ge $working.Width -or $point.Y -ge $working.Height -or $visited[$point.X, $point.Y]) { continue }
  $visited[$point.X, $point.Y] = $true
  $color = $working.GetPixel($point.X, $point.Y)
  if ([Math]::Abs($color.R - 10) -gt 90 -or [Math]::Abs($color.G - 11) -gt 90 -or [Math]::Abs($color.B - 42) -gt 90) { continue }
  $working.SetPixel($point.X, $point.Y, [System.Drawing.Color]::Transparent)
  $queue.Enqueue([System.Drawing.Point]::new($point.X + 1, $point.Y)); $queue.Enqueue([System.Drawing.Point]::new($point.X - 1, $point.Y))
  $queue.Enqueue([System.Drawing.Point]::new($point.X, $point.Y + 1)); $queue.Enqueue([System.Drawing.Point]::new($point.X, $point.Y - 1))
}

$minX = $working.Width; $minY = $working.Height; $maxX = 0; $maxY = 0
for ($y = 0; $y -lt $working.Height; $y++) { for ($x = 0; $x -lt $working.Width; $x++) { if ($working.GetPixel($x, $y).A -gt 8) { $minX = [Math]::Min($minX, $x); $minY = [Math]::Min($minY, $y); $maxX = [Math]::Max($maxX, $x); $maxY = [Math]::Max($maxY, $y) } } }
$crop = New-Object System.Drawing.Bitmap(($maxX - $minX + 1), ($maxY - $minY + 1), [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$cropGraphics = [System.Drawing.Graphics]::FromImage($crop)
$cropGraphics.DrawImage($working, [System.Drawing.Rectangle]::new(0, 0, $crop.Width, $crop.Height), [System.Drawing.Rectangle]::new($minX, $minY, $crop.Width, $crop.Height), [System.Drawing.GraphicsUnit]::Pixel)
$cropGraphics.Dispose(); $working.Dispose()

function New-SizedPng([int]$size, [bool]$opaque, [string]$path) {
  $bitmap = New-Object System.Drawing.Bitmap($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bitmap)
  $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  if ($opaque) { $g.Clear([System.Drawing.Color]::FromArgb(255, 10, 11, 42)); $padding = [int]($size * .12) } else { $g.Clear([System.Drawing.Color]::Transparent); $padding = 0 }
  $available = $size - 2 * $padding
  $scale = [Math]::Min($available / $crop.Width, $available / $crop.Height)
  $width = [int]($crop.Width * $scale); $height = [int]($crop.Height * $scale)
  $x = [int](($size - $width) / 2); $y = [int](($size - $height) / 2)
  $g.DrawImage($crop, $x, $y, $width, $height); $g.Dispose()
  $bitmap.Save($path, [System.Drawing.Imaging.ImageFormat]::Png); $bitmap.Dispose()
}

New-SizedPng 512 $false (Join-Path $publicPath 'icon.png')
New-SizedPng 180 $true (Join-Path $publicPath 'apple-icon.png')

$sizes = @(16, 32, 48); $pngData = @()
foreach ($size in $sizes) {
  $temp = Join-Path ([System.IO.Path]::GetTempPath()) "nurtive-favicon-$size.png"
  New-SizedPng $size $false $temp
  $pngData += ,([System.IO.File]::ReadAllBytes($temp)); Remove-Item -LiteralPath $temp
}
$stream = [System.IO.File]::Create((Join-Path $publicPath 'favicon.ico'))
$writer = [System.IO.BinaryWriter]::new($stream)
$writer.Write([UInt16]0); $writer.Write([UInt16]1); $writer.Write([UInt16]$sizes.Count)
$offset = 6 + 16 * $sizes.Count
for ($i = 0; $i -lt $sizes.Count; $i++) {
  $dimension = if ($sizes[$i] -eq 256) { 0 } else { $sizes[$i] }
  $writer.Write([Byte]$dimension); $writer.Write([Byte]$dimension); $writer.Write([Byte]0); $writer.Write([Byte]0)
  $writer.Write([UInt16]1); $writer.Write([UInt16]32); $writer.Write([UInt32]$pngData[$i].Length); $writer.Write([UInt32]$offset)
  $offset += $pngData[$i].Length
}
foreach ($bytes in $pngData) { $writer.Write($bytes) }
$writer.Dispose(); $crop.Dispose()
