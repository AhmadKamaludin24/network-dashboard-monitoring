import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { BotIcon, SendIcon, UserIcon, SparklesIcon, Loader2Icon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { GoogleGenerativeAI } from "@google/generative-ai"

export default function NetworkBot() {
  const [messages, setMessages] = React.useState([
    { id: 1, text: "Hello! I am your AI Network Assistant powered by Gemini. I have access to real-time network metadata. How can I help you?", sender: "bot" }
  ])
  const [input, setInput] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)

  // Initialize Gemini
  const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || "")
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    systemInstruction: `You are a professional Network Administrator Assistant for a high school TKJ (Computer and Network Engineering) lab. 
    Your name is 'NetBot'. You help administrators manage devices, monitor traffic, and secure the network.
    Current Network Context:
    - Gateway: 192.168.1.1 (MikroTik CCR)
    - Active Nodes: 128
    - Uptime: 99.9%
    - Avg Latency: 15ms
    - Main Segments: 192.168.1.0/24 (Management), 172.16.10.0/24 (Student Lab).
    Be technical, concise, and helpful. If asked to block a device, explain that you are currently in 'monitor-only' mode but can guide the user through the firewall settings.`
  })

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMsg = { id: Date.now(), text: input, sender: "user" }
    setMessages(prev => [...prev, userMsg])
    setInput("")
    setIsLoading(true)

    try {
      if (!import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.VITE_GEMINI_API_KEY === "YOUR_API_KEY_HERE") {
        throw new Error("API Key not found. Please add your VITE_GEMINI_API_KEY to .env.local")
      }

      const history = messages
        .filter((m, index) => !(index === 0 && m.sender === "bot"))
        .map(m => ({
          role: m.sender === "user" ? "user" : "model",
          parts: [{ text: m.text }],
        }))

      const chat = model.startChat({ history })

      const result = await chat.sendMessage(input)
      const response = await result.response
      const text = response.text()

      setMessages(prev => [...prev, { id: Date.now() + 1, text, sender: "bot" }])
    } catch (error) {
      console.error("Gemini Error:", error)
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: `Error: ${error.message || "Failed to connect to Gemini. Check your API key and connection."}`,
        sender: "bot"
      }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-1 flex-col overflow-auto bg-background/50">
      <div className="flex flex-col h-full gap-6 py-6 px-4 lg:px-6">
        <div className="flex items-center gap-2">
          <BotIcon className="size-6 text-purple-500" />
          <h2 className="text-2xl font-bold tracking-tight">Network Bot (Gemini Flash)</h2>
        </div>

        <Card className="flex flex-col flex-1 border-purple-500/10 bg-black/20 shadow-2xl overflow-hidden">
          <CardHeader className="border-b border-border/50 py-3 bg-secondary/20">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
                <SparklesIcon className="size-6 text-purple-500 animate-pulse" />
              </div>
              <div>
                <CardTitle className="text-base">Gemini Net-Assistant</CardTitle>
                <div className="flex items-center gap-1.5 text-xs text-green-500">
                  <div className="size-1.5 rounded-full bg-green-500 animate-pulse" />
                  Model: Gemini 1.5 Flash | Online
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent className="flex-1 p-0 overflow-hidden">
            <ScrollArea className="h-[calc(100vh-400px)] p-6">
              <div className="space-y-6">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`size-8 rounded-full flex items-center justify-center shrink-0 border ${msg.sender === 'bot' ? 'bg-purple-500/20 border-purple-500/30' : 'bg-secondary border-border'
                      }`}>
                      {msg.sender === 'bot' ? <BotIcon className="size-4 text-purple-500" /> : <UserIcon className="size-4" />}
                    </div>
                    <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${msg.sender === 'bot' ? 'bg-secondary/50 text-foreground rounded-tl-none whitespace-pre-wrap' : 'bg-purple-500 text-white rounded-tr-none'
                      }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-3">
                    <div className="size-8 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0 border border-purple-500/30">
                      <Loader2Icon className="size-4 text-purple-500 animate-spin" />
                    </div>
                    <div className="bg-secondary/50 rounded-2xl px-4 py-2.5 text-sm text-muted-foreground animate-pulse">
                      Analyzing network data...
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>

          <div className="p-4 border-t border-border/50 bg-secondary/10">
            <form
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex gap-2"
            >
              <Input
                placeholder="Ask about DHCP, VLANs, or device status..."
                className="bg-background border-border/50"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
              />
              <Button type="submit" className="bg-purple-600 hover:bg-purple-700" disabled={isLoading}>
                {isLoading ? <Loader2Icon className="size-4 animate-spin" /> : <SendIcon className="size-4" />}
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </div>
  )
}
