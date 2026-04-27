import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { SparklesIcon, BrainCircuitIcon, BotIcon, ZapIcon } from "lucide-react"

export default function AIPage() {
  return (
    <div className="flex flex-1 flex-col overflow-auto bg-background/50">
      <div className="flex flex-col gap-6 py-6 px-4 lg:px-6">
        <div className="flex items-center gap-2">
          <SparklesIcon className="size-6 text-purple-500 animate-pulse" />
          <h2 className="text-2xl font-bold tracking-tight">AI Powered Tools</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-purple-500/20 bg-purple-500/5">
            <CardHeader>
              <BotIcon className="size-8 text-purple-500 mb-2" />
              <CardTitle>Network Assistant</CardTitle>
              <CardDescription>Talk to your network via natural language</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-32 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center text-xs text-muted-foreground italic">
                Initializing LLM weights...
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-500/20 bg-blue-500/5">
            <CardHeader>
              <BrainCircuitIcon className="size-8 text-blue-500 mb-2" />
              <CardTitle>Anomaly Detection</CardTitle>
              <CardDescription>Predictive analysis of traffic patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-blue-400">
                <ZapIcon className="size-4 animate-bounce" />
                Scanning for traffic spikes...
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-500/20 bg-green-500/5">
            <CardHeader>
              <SparklesIcon className="size-8 text-green-500 mb-2" />
              <CardTitle>AI Insights</CardTitle>
              <CardDescription>Automated performance optimization</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                AI recommends: Upgrade ether2-lab bandwidth by 20% based on student usage peaks.
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-gradient-to-br from-purple-500/10 via-background to-blue-500/10 border-white/5">
          <CardHeader>
            <CardTitle>AI Performance Summary</CardTitle>
          </CardHeader>
          <CardContent className="h-[200px] flex items-center justify-center border-t border-white/5">
             <p className="text-muted-foreground animate-pulse">Neural engine operational - No critical issues detected.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
