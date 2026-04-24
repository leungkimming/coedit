# iPhone Connection Troubleshooting

## Current Status:
- ✅ Server running on Windows PC
- ✅ IP Address: 192.168.0.7
- ✅ Port 3000 is open
- ✅ Firewall rules created
- ❌ iPhone cannot connect ("server stopped responding")

## Most Likely Cause: Router AP Isolation

Your router might have **AP Isolation** (also called **Client Isolation**) enabled, which prevents devices from communicating with each other even on the same WiFi.

### Check Router Settings:

1. **Access your router admin page:**
   - Open browser and go to: `http://192.168.0.1` or `http://192.168.1.1`
   - Login with router credentials (often on router label)

2. **Look for these settings:**
   - **AP Isolation** - Turn OFF
   - **Client Isolation** - Turn OFF  
   - **Wireless Isolation** - Turn OFF
   - **Guest Network Isolation** - Make sure iPhone is NOT on guest network

3. **Save and restart router**

## Alternative Solutions:

### Solution 1: Use USB Tethering (Guaranteed to work)
1. Connect iPhone to PC via USB
2. Enable "Personal Hotspot" on iPhone
3. On PC, connect to iPhone's hotspot
4. Get new IP: Run `ipconfig` and find the new iPhone network IP
5. On iPhone Safari: `http://[new-ip]:3000`

### Solution 2: Use ngrok (Internet tunnel)
1. Download ngrok: https://ngrok.com/download
2. Run: `ngrok http 3000`
3. Use the https URL it provides on your iPhone
4. Works from anywhere, not just local network

### Solution 3: Temporarily Disable Windows Firewall (Test Only)

**Run PowerShell as Administrator:**
```powershell
# Disable Public firewall temporarily
netsh advfirewall set publicprofile state off

# Test from iPhone
# Then re-enable:
netsh advfirewall set publicprofile state on
```

### Solution 4: Add Node.js Program to Firewall

**Run PowerShell as Administrator:**
```powershell
$nodePath = (Get-Command node).Source
New-NetFirewallRule -DisplayName "Node.js Program" -Direction Inbound -Program $nodePath -Action Allow -Profile Any
```

## Quick Diagnostics:

### Test 1: Can iPhone ping the PC?
On iPhone, download "Network Ping Lite" app and ping `192.168.0.7`
- If ping works → Firewall issue
- If ping fails → Router isolation or different network

### Test 2: Can Windows PC browse from browser?
On Windows, open browser: `http://192.168.0.7:3000`
- Should work (we tested this already ✅)

### Test 3: Are both on same network?
- iPhone WiFi: Should show "feifei 4"
- Windows WiFi: Connected to "feifei 4"
- iPhone should NOT be on guest network

### Test 4: Check iPhone Local Network Permission
Settings → Privacy & Security → Local Network → Safari (must be ON)

## Current Firewall Rules:
```
✅ Node.js Port 3000 (Any profile)
✅ Node.js Port 3000 Public (Public profile)
```

## Next Steps:
1. Check router AP Isolation settings (most likely issue)
2. Or try ngrok for immediate solution
3. Or use iPhone USB tethering
4. Or temporarily disable Windows Public firewall to confirm it's not firewall

---
Last updated: Based on connection test results
