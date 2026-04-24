# Fix Node.js Firewall Blocking Issue
# Run this script as Administrator (Right-click → Run as Administrator)

Write-Host "Fixing Node.js firewall rules..." -ForegroundColor Yellow

# Change blocking Node.js rules to Allow
Get-NetFirewallRule | Where-Object {
    $_.DisplayName -eq "Node.js JavaScript Runtime" -and 
    $_.Profile -like "*Public*" -and 
    $_.Action -eq "Block"
} | ForEach-Object {
    Write-Host "Changing rule: $($_.DisplayName) from Block to Allow" -ForegroundColor Green
    Set-NetFirewallRule -Name $_.Name -Action Allow
}

Write-Host "`nDone! Node.js should now be accessible from iPhone." -ForegroundColor Green
Write-Host "Try connecting to: http://192.168.0.7:3000" -ForegroundColor Cyan

# Display all Node.js rules
Write-Host "`nCurrent Node.js Firewall Rules:" -ForegroundColor Yellow
Get-NetFirewallRule | Where-Object {$_.DisplayName -like "*Node*"} | 
    Select-Object DisplayName, Enabled, Profile, Direction, Action | 
    Format-Table -AutoSize
