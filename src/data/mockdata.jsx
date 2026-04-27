import { 
  WifiIcon, 
  ActivityIcon, 
  ShieldAlertIcon, 
  GlobeIcon, 
  ServerIcon, 
  NetworkIcon, 
  LaptopIcon,
  TrendingUpIcon,
  TargetIcon,
  LightbulbIcon
} from "lucide-react"

// Core Device Data (formerly data.json)
export const initialDevices = [
  {
    "id": "DEV-001",
    "hostname": "Mikrotik-CCR-Core",
    "ip_address": "192.168.1.1",
    "mac_address": "4C:5E:0C:D1:22:A4",
    "interface": "ether1-wan",
    "bandwidth_usage": "145 Mbps",
    "status": "active",
    "uptime": "15d 04h 22m"
  },
  {
    "id": "DEV-002",
    "hostname": "Server-Dapodik",
    "ip_address": "192.168.1.10",
    "mac_address": "00:15:5D:01:AF:22",
    "interface": "ether2-lan",
    "bandwidth_usage": "85 Mbps",
    "status": "active",
    "uptime": "45d 12h 05m"
  },
  {
    "id": "DEV-003",
    "hostname": "PC-Lab-TKJ-01",
    "ip_address": "172.16.10.101",
    "mac_address": "D8:BB:C1:44:F2:11",
    "interface": "wlan1",
    "bandwidth_usage": "12 Mbps",
    "status": "active",
    "uptime": "02h 15m"
  },
  {
    "id": "DEV-004",
    "hostname": "PC-Lab-TKJ-02",
    "ip_address": "172.16.10.102",
    "mac_address": "D8:BB:C1:44:F2:12",
    "interface": "wlan1",
    "bandwidth_usage": "0 Mbps",
    "status": "inactive",
    "uptime": "00h 00m"
  },
  {
    "id": "DEV-005",
    "hostname": "AP-Ruang-Guru",
    "ip_address": "192.168.1.20",
    "mac_address": "B4:FB:E4:C1:22:88",
    "interface": "ether3-vlan10",
    "bandwidth_usage": "42 Mbps",
    "status": "active",
    "uptime": "08d 20h 11m"
  },
  {
    "id": "DEV-006",
    "hostname": "Unknown-Device",
    "ip_address": "192.168.1.211",
    "mac_address": "F2:A3:B4:C5:D6:E7",
    "interface": "ether4",
    "bandwidth_usage": "2 Mbps",
    "status": "warning",
    "uptime": "00h 05m"
  }
]

// Dashboard Activities
export const activities = [
  { id: 1, event: "New device connected: PC-Lab-01", time: "2 mins ago", icon: WifiIcon, color: "text-green-500" },
  { id: 2, event: "High latency detected on ether1-wan", time: "15 mins ago", icon: ActivityIcon, color: "text-yellow-500" },
  { id: 3, event: "Blocked suspicious IP: 192.168.1.211", time: "1 hour ago", icon: ShieldAlertIcon, color: "text-red-500" },
  { id: 4, event: "System Backup Completed", time: "3 hours ago", icon: ActivityIcon, color: "text-blue-500" },
]

// Network Topology Nodes
export const topologyNodes = [
  { name: "Internet", icon: GlobeIcon, status: "Online", color: "text-blue-500" },
  { name: "CCR-Core-Router", icon: ServerIcon, status: "Online", color: "text-green-500" },
  { name: "Switch-Managed-L2", icon: NetworkIcon, status: "Online", color: "text-green-500" },
  { name: "Access-Point-01", icon: WifiIcon, status: "Online", color: "text-green-500" },
  { name: "PC-Lab-TKJ", icon: LaptopIcon, status: "Online", color: "text-green-500" },
]

// Traffic Analytics Data
export const bandwidthData = [
  { name: "Mikrotik-CCR", value: 450, fill: "var(--color-mikrotik)" },
  { name: "Server-Dapodik", value: 300, fill: "var(--color-server)" },
  { name: "AP-Ruang-Guru", value: 200, fill: "var(--color-ap)" },
  { name: "Switch-L2", value: 150, fill: "var(--color-switch)" },
]

export const peakHoursData = [
  { hour: "08:00", usage: 120 },
  { hour: "10:00", usage: 450 },
  { hour: "12:00", usage: 300 },
  { hour: "14:00", usage: 520 },
  { hour: "16:00", usage: 380 },
  { hour: "18:00", usage: 150 },
]

// Security Threats & Blocked Devices
export const initialBlockedDevices = [
  { id: "NET-211", hostname: "Unknown-Android-88", mac: "F2:A3:B4:C5:D6:E7", reason: "Attempted SSH Brute Force" },
  { id: "NET-215", hostname: "Laptop-Guest-02", mac: "A1:B2:C3:D4:E5:F6", reason: "Policy Violation" },
]

export const threats = [
  { id: 1, type: "Port Scan", source: "103.12.44.5", time: "10:15 AM", severity: "High" },
  { id: 2, type: "Malware Signature", source: "192.168.1.45", time: "09:30 AM", severity: "Medium" },
  { id: 3, type: "Unauthorized Access", source: "172.16.10.12", time: "Yesterday", severity: "Low" },
]

// System Logs
export const systemLogs = [
  { timestamp: "2024-04-26 12:00:01", level: "INFO", message: "Mikrotik-CCR-Core: User 'admin' logged in via WebFig from 192.168.1.15" },
  { timestamp: "2024-04-26 11:45:22", level: "WARN", message: "Interface ether1-wan: Link down (detected by watchdog)" },
  { timestamp: "2024-04-26 11:45:25", level: "INFO", message: "Interface ether1-wan: Link up (1000Mbps Full Duplex)" },
  { timestamp: "2024-04-26 11:30:00", level: "INFO", message: "System: Scheduled backup to cloud-storage completed successfully" },
  { timestamp: "2024-04-26 10:15:05", level: "ERROR", message: "Firewall: Blocked port scan from 103.12.44.5 on port 80, 443, 22" },
  { timestamp: "2024-04-26 09:00:10", level: "INFO", message: "DHCP: Assigned 192.168.1.102 to MAC F2:A3:B4:C5:D6:E7" },
  { timestamp: "2024-04-26 08:30:15", level: "INFO", message: "Wireless: AP-Ruang-Guru connected to Core Switch on GigabitEthernet0/1" },
  { timestamp: "2024-04-26 08:00:00", level: "INFO", message: "System: NTP synchronized with pool.ntp.org" },
]

// AI Insights
export const aiInsights = [
  {
    title: "Bandwidth Optimization",
    description: "Ether2-Lab shows 90% utilization during morning hours. Recommendation: Increase queue limit to 500Mbps.",
    impact: "High",
    icon: TrendingUpIcon,
    color: "text-blue-500"
  },
  {
    title: "Idle Device Detection",
    description: "12 student laptops have been connected but idle for 3 hours. Suggesting automatic session termination.",
    impact: "Medium",
    icon: TargetIcon,
    color: "text-yellow-500"
  },
  {
    title: "Peak Usage Prediction",
    description: "AI predicts a 30% traffic increase tomorrow based on historical Tuesday patterns.",
    impact: "Low",
    icon: LightbulbIcon,
    color: "text-green-500"
  }
]

// Anomaly Detection
export const networkAnomalies = [
  { id: 1, type: "Traffic Spike", source: "192.168.1.100", severity: "Critical", time: "10:45 AM" },
  { id: 2, type: "Unknown Port Activity", source: "172.16.20.44", severity: "Warning", time: "09:12 AM" },
  { id: 3, type: "DNS Tunneling Suspected", source: "192.168.1.5", severity: "Low", time: "08:30 AM" },
]
