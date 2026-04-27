import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { systemLogs } from "@/data/mockdata"

export default function Logs() {
  return (
    <div className="flex flex-1 flex-col overflow-auto">
      <div className="flex flex-col gap-6 py-6 px-4 lg:px-6">
        <h2 className="text-2xl font-bold tracking-tight">System Logs</h2>
        
        <Card className="bg-black border-border shadow-2xl">
          <CardHeader className="border-b border-border/50 py-3">
            <CardTitle className="text-sm font-mono text-muted-foreground flex items-center gap-2">
              <div className="size-2 rounded-full bg-red-500" />
              <div className="size-2 rounded-full bg-yellow-500" />
              <div className="size-2 rounded-full bg-green-500" />
              terminal -- console.log
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[600px] w-full p-4 font-mono text-xs">
              <div className="space-y-1">
                {systemLogs.map((log, index) => (
                  <div key={index} className="flex gap-4 hover:bg-white/5 p-1 rounded transition-colors group">
                    <span className="text-muted-foreground shrink-0">[{log.timestamp}]</span>
                    <span className={`font-bold shrink-0 w-12 ${
                      log.level === "ERROR" ? "text-red-500" : 
                      log.level === "WARN" ? "text-yellow-500" : 
                      "text-blue-500"
                    }`}>{log.level}</span>
                    <span className="text-foreground/90 group-hover:text-foreground"> - {log.message}</span>
                  </div>
                ))}
                <div className="flex gap-2 animate-pulse text-green-500 pt-4">
                  <span>_</span>
                  <span className="sr-only">Cursor</span>
                </div>
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
