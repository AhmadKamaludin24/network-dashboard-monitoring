import * as React from "react"
import { DevicesTable } from "@/components/devices-table"
import { Input } from "@/components/ui/input"
import { SearchIcon, FilterIcon, RefreshCcwIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { initialDevices } from "@/data/mockdata"
import { toast } from "sonner"

export default function Devices() {
  const [devices, setDevices] = React.useState(initialDevices)
  const [searchTerm, setSearchTerm] = React.useState("")

  const filteredData = React.useMemo(() => {
    return devices.filter(device => 
      device.hostname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      device.ip_address.includes(searchTerm) ||
      device.mac_address.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [searchTerm, devices])

  const handleBlock = (id) => {
    setDevices(prev => prev.map(device => 
      device.id === id ? { ...device, status: "blocked" } : device
    ))
    toast.success(`Device ${id} has been blocked`, {
      description: "Changes applied to firewall rules successfully.",
    })
  }

  const handleUnblock = (id) => {
    setDevices(prev => prev.map(device => 
      device.id === id ? { ...device, status: "active" } : device
    ))
    toast.info(`Device ${id} has been restored`, {
      description: "Restored connection for this device.",
    })
  }

  return (
    <div className="flex flex-1 flex-col overflow-auto bg-background/50">
      <div className="flex flex-col gap-6 py-6 px-4 lg:px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight">Active Devices</h2>
            <p className="text-sm text-muted-foreground font-mono">
              Segment: 192.168.1.0/24 | Found: {filteredData.length} devices
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="relative w-full max-sm:flex-1 max-w-sm">
              <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Filter by IP, MAC, or Hostname..."
                className="pl-8 h-9 bg-card"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon" className="h-9 w-9 shrink-0">
              <FilterIcon className="size-4" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className="h-9 w-9 shrink-0"
              onClick={() => setDevices(initialDevices)}
            >
              <RefreshCcwIcon className="size-4" />
            </Button>
          </div>
        </div>

        <DevicesTable 
          data={filteredData} 
          onBlock={handleBlock}
          onUnblock={handleUnblock}
        />
        
        <div className="flex items-center justify-between px-2">
          <p className="text-xs text-muted-foreground italic">
            * Firewall rules are synced in real-time
          </p>
          <div className="flex gap-1">
            <Button variant="outline" size="sm" className="h-7 text-[10px]">PREVIOUS</Button>
            <Button variant="outline" size="sm" className="h-7 text-[10px]">NEXT</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
