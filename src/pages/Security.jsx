import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { ShieldCheckIcon, Trash2Icon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { initialBlockedDevices, threats } from "@/data/mockdata"

export default function Security() {
  const [blockedDevices, setBlockedDevices] = React.useState(initialBlockedDevices)

  return (
    <div className="flex flex-1 flex-col overflow-auto">
      <div className="flex flex-col gap-6 py-6 px-4 lg:px-6">
        <h2 className="text-2xl font-bold tracking-tight">Security & Firewall</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div>
                <CardTitle className="text-lg">Firewall Configuration</CardTitle>
                <CardDescription>Manage active protection layers</CardDescription>
              </div>
              <ShieldCheckIcon className="size-6 text-green-500" />
            </CardHeader>
            <CardContent className="space-y-6 pt-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Intrusion Detection (IDS)</Label>
                  <p className="text-xs text-muted-foreground">Monitor network for suspicious activity</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Firewall Protection</Label>
                  <p className="text-xs text-muted-foreground">Filter incoming/outgoing traffic</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>VPN Access</Label>
                  <p className="text-xs text-muted-foreground">Enable remote secure tunnels</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Security Threats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {threats.map((threat) => (
                  <div key={threat.id} className="flex items-center justify-between border-b border-border/50 pb-3 last:border-0 last:pb-0">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{threat.type}</span>
                      <span className="text-xs text-muted-foreground">Source: {threat.source}</span>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <Badge variant={threat.severity === "High" ? "destructive" : "outline"} className="text-[10px]">
                        {threat.severity}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground">{threat.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Blocked Devices Blacklist</CardTitle>
            <CardDescription>Devices currently restricted from the network</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left border-b border-border">
                    <th className="pb-2 font-medium">Hostname</th>
                    <th className="pb-2 font-medium">MAC Address</th>
                    <th className="pb-2 font-medium">Reason</th>
                    <th className="pb-2 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {blockedDevices.map((device) => (
                    <tr key={device.id}>
                      <td className="py-3 font-mono">{device.hostname}</td>
                      <td className="py-3 font-mono">{device.mac}</td>
                      <td className="py-3 text-muted-foreground">{device.reason}</td>
                      <td className="py-3 text-right">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-red-500"
                          onClick={() => setBlockedDevices(prev => prev.filter(d => d.id !== device.id))}
                        >
                          <Trash2Icon className="size-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
