import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { SectionCards } from "@/components/section-cards"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { activities } from "@/data/mockdata"

export default function Dashboard() {
  return (
    <div className="flex flex-1 flex-col overflow-auto">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
          <SectionCards />
          <div className="grid grid-cols-1 gap-4 px-4 lg:grid-cols-3 lg:px-6">
            <div className="lg:col-span-2">
              <ChartAreaInteractive />
            </div>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-4">
                  {activities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3 border-b border-border/50 pb-3 last:border-0 last:pb-0">
                      <div className={`mt-0.5 rounded-full bg-secondary p-1.5 ${activity.color}`}>
                        <activity.icon className="size-4" />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-medium">{activity.event}</span>
                        <span className="text-xs text-muted-foreground">{activity.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}