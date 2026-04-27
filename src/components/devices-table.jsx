import * as React from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  MoreVerticalIcon, 
  CheckCircle2Icon, 
  AlertCircleIcon, 
  BanIcon, 
  ClockIcon,
  WifiIcon,
  GlobeIcon,
  ShieldCheckIcon,
  UndoIcon
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function DevicesTable({ data, onBlock, onUnblock }) {
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <Table>
        <TableHeader className="bg-muted/50">
          <TableRow className="border-border">
            <TableHead className="w-[200px] font-bold">HOSTNAME</TableHead>
            <TableHead className="font-bold text-center">STATUS</TableHead>
            <TableHead className="font-bold">IP ADDRESS</TableHead>
            <TableHead className="font-bold">MAC ADDRESS</TableHead>
            <TableHead className="font-bold">INTERFACE</TableHead>
            <TableHead className="font-bold text-right">BANDWIDTH</TableHead>
            <TableHead className="font-bold text-right">UPTIME</TableHead>
            <TableHead className="w-[50px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.length > 0 ? (
            data.map((device) => (
              <TableRow key={device.id} className="hover:bg-muted/30 transition-colors border-border/50">
                <TableCell className="font-medium">
                  <div className="flex flex-col">
                    <span className="text-foreground">{device.hostname}</span>
                    <span className="text-[10px] text-muted-foreground font-mono">{device.id}</span>
                  </div>
                </TableCell>
                <TableCell className="text-center">
                  <StatusBadge status={device.status} />
                </TableCell>
                <TableCell className="font-mono text-xs">{device.ip_address}</TableCell>
                <TableCell className="font-mono text-[10px] text-muted-foreground uppercase">{device.mac_address}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <InterfaceIcon type={device.interface} />
                    <span className="text-xs font-mono">{device.interface}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex flex-col items-end">
                    <span className="font-bold text-sm">{device.bandwidth_usage}</span>
                    <span className="text-[10px] text-muted-foreground italic">Current load</span>
                  </div>
                </TableCell>
                <TableCell className="text-right text-xs text-muted-foreground font-mono">
                  {device.uptime}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                        <MoreVerticalIcon className="size-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <DropdownMenuLabel>Device Controls</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="gap-2">
                        <GlobeIcon className="size-4" /> Ping Device
                      </DropdownMenuItem>
                      <DropdownMenuItem className="gap-2">
                        <NetworkIcon className="size-4" /> Trace Route
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      {device.status === "blocked" ? (
                        <DropdownMenuItem 
                          className="text-green-500 gap-2 font-bold"
                          onClick={() => onUnblock(device.id)}
                        >
                          <UndoIcon className="size-4" /> Restore Connection
                        </DropdownMenuItem>
                      ) : (
                        <DropdownMenuItem 
                          className="text-red-500 gap-2 font-bold"
                          onClick={() => onBlock(device.id)}
                        >
                          <BanIcon className="size-4" /> Block MAC Address
                        </DropdownMenuItem>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={8} className="h-32 text-center text-muted-foreground italic">
                No matching devices found in current segment.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}

function StatusBadge({ status }) {
  const configs = {
    active: {
      color: "bg-green-500/10 text-green-500 border-green-500/20",
      icon: CheckCircle2Icon,
      label: "ACTIVE"
    },
    warning: {
      color: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
      icon: AlertCircleIcon,
      label: "WARNING"
    },
    blocked: {
      color: "bg-red-500/10 text-red-500 border-red-500/20",
      icon: BanIcon,
      label: "BLOCKED"
    },
    inactive: {
      color: "bg-muted text-muted-foreground border-border",
      icon: ClockIcon,
      label: "OFFLINE"
    }
  }

  const config = configs[status] || configs.inactive
  const Icon = config.icon

  return (
    <Badge variant="outline" className={`gap-1.5 px-2 py-0.5 text-[10px] font-bold tracking-wider ${config.color}`}>
      <Icon className="size-3" />
      {config.label}
    </Badge>
  )
}

function InterfaceIcon({ type }) {
  if (type.includes("wlan")) return <WifiIcon className="size-3 text-blue-500" />
  if (type.includes("ether")) return <div className="size-1.5 rounded-full bg-orange-500" />
  if (type.includes("sfp")) return <div className="size-1.5 rounded-full bg-purple-500" />
  return <div className="size-1.5 rounded-full bg-muted-foreground" />
}

function NetworkIcon({ className }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <rect x="16" y="16" width="6" height="6" rx="1" />
      <rect x="2" y="16" width="6" height="6" rx="1" />
      <rect x="9" y="2" width="6" height="6" rx="1" />
      <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
      <path d="M12 12V8" />
    </svg>
  )
}
