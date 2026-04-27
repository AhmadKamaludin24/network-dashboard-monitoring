import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Cell, Pie, PieChart } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { bandwidthData, peakHoursData } from "@/data/mockdata"

const chartConfig = {
  value: {
    label: "Usage (Mbps)",
  },
  mikrotik: {
    label: "Mikrotik-CCR",
    color: "hsl(var(--chart-1))",
  },
  server: {
    label: "Server-Dapodik",
    color: "hsl(var(--chart-2))",
  },
  ap: {
    label: "AP-Ruang-Guru",
    color: "hsl(var(--chart-3))",
  },
  switch: {
    label: "Switch-L2",
    color: "hsl(var(--chart-4))",
  },
  usage: {
    label: "Traffic Usage",
    color: "hsl(var(--chart-1))",
  }
}

export default function Analytics() {
  return (
    <div className="flex flex-1 flex-col overflow-auto">
      <div className="flex flex-col gap-6 py-6 px-4 lg:px-6">
        <h2 className="text-2xl font-bold tracking-tight">Traffic Analytics</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Bandwidth Distribution</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ChartContainer config={chartConfig} className="h-full w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={bandwidthData}>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" hide />
                    <YAxis hide />
                    <ChartTooltip
                      content={<ChartTooltipContent />}
                      cursor={{ fill: "hsl(var(--secondary))", opacity: 0.2 }}
                    />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                      {bandwidthData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={Object.values(chartConfig)[index + 1]?.color || "var(--primary)"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
              <div className="mt-4 flex flex-wrap justify-center gap-4">
                {Object.entries(chartConfig).filter(([key]) => key !== 'value' && key !== 'usage').map(([key, config]) => (
                  <div key={key} className="flex items-center gap-2">
                    <div className="size-3 rounded-full" style={{ backgroundColor: config.color }} />
                    <span className="text-xs text-muted-foreground">{config.label}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Usage Share %</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ChartContainer config={chartConfig} className="h-full w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={bandwidthData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {bandwidthData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={Object.values(chartConfig)[index + 1]?.color || "var(--primary)"} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Traffic Consumption Trend (Mbps)</CardTitle>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ChartContainer config={chartConfig} className="h-full w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={peakHoursData}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="hour" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="usage" fill="var(--color-usage)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
