import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRightIcon } from "lucide-react"
import { topologyNodes } from "@/data/mockdata"

export default function Topology() {
  return (
    <div className="flex flex-1 flex-col overflow-auto">
      <div className="flex flex-col gap-6 py-6 px-4 lg:px-6">
        <h2 className="text-2xl font-bold tracking-tight">Network Topology</h2>
        
        <Card className="bg-secondary/20 border-dashed">
          <CardContent className="flex flex-col md:flex-row items-center justify-center gap-4 py-20">
            {topologyNodes.map((node, index) => (
              <div key={node.name} className="flex flex-col md:flex-row items-center gap-4">
                <div className="flex flex-col items-center gap-3">
                  <div className={`rounded-2xl bg-background p-6 shadow-xl border-2 border-border/50 ${node.color}`}>
                    <node.icon className="size-10" />
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-sm">{node.name}</p>
                    <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20 text-[10px]">
                      {node.status}
                    </Badge>
                  </div>
                </div>
                {index < topologyNodes.length - 1 && (
                  <ArrowRightIcon className="size-6 text-muted-foreground rotate-90 md:rotate-0" />
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Connection Details</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <ul className="space-y-2">
                <li className="flex justify-between"><span>Backbone Type</span> <span className="text-foreground font-mono">Fiber Optic</span></li>
                <li className="flex justify-between"><span>Core Router</span> <span className="text-foreground font-mono">MikroTik CCR2004</span></li>
                <li className="flex justify-between"><span>Local Switch</span> <span className="text-foreground font-mono">Cisco 2960X</span></li>
                <li className="flex justify-between"><span>VLAN Configuration</span> <span className="text-foreground font-mono">Active (8 VLANs)</span></li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Infrastructure Health</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-6">
              <div className="flex flex-col items-center gap-2">
                <div className="text-4xl font-bold text-green-500">Good</div>
                <p className="text-xs text-muted-foreground">All nodes responding under 5ms</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
