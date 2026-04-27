import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { BrainCircuitIcon, ZapIcon, AlertTriangleIcon, ShieldIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { networkAnomalies } from "@/data/mockdata"

export default function Anomalies() {
  return (
    <div className="flex flex-1 flex-col overflow-auto bg-background/50">
      <div className="flex flex-col gap-6 py-6 px-4 lg:px-6">
        <div className="flex items-center gap-2">
          <BrainCircuitIcon className="size-6 text-blue-500" />
          <h2 className="text-2xl font-bold tracking-tight">Anomaly Detection</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-blue-500/20 bg-blue-500/5">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Real-time Scanner</CardTitle>
                  <CardDescription>AI monitoring packet headers</CardDescription>
                </div>
                <ZapIcon className="size-6 text-blue-500 animate-pulse" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Scan Rate</span>
                  <span className="font-mono">45.2k pkts/sec</span>
                </div>
                <div className="w-full bg-blue-500/10 h-1 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full w-2/3 animate-progress" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Detection History</CardTitle>
              <CardDescription>Last 24 hours</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {networkAnomalies.map((anomaly) => (
                  <div key={anomaly.id} className="flex items-center justify-between border-b border-border/50 pb-3 last:border-0 last:pb-0">
                    <div className="flex gap-3 items-center">
                      <AlertTriangleIcon className={`size-4 ${anomaly.severity === 'Critical' ? 'text-red-500' : 'text-yellow-500'}`} />
                      <div className="flex flex-col">
                        <span className="text-sm font-medium">{anomaly.type}</span>
                        <span className="text-xs text-muted-foreground">{anomaly.source}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <Badge variant="outline" className="text-[10px]">{anomaly.severity}</Badge>
                      <span className="text-[10px] text-muted-foreground">{anomaly.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-dashed">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldIcon className="size-5 text-green-500" />
              Pattern Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground italic text-center py-10">
              "System baseline established. Currently matching all incoming traffic against 4,200+ known attack signatures."
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
