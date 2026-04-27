import { BrowserRouter, Routes, Route } from "react-router-dom"
import MainLayout from "./Layout/MainLayout"
import Dashboard from "./pages/Dashboard"
import Topology from "./pages/Topology"
import Devices from "./pages/Devices"
import Analytics from "./pages/Analytics"
import Security from "./pages/Security"
import Logs from "./pages/Logs"
import AIInsights from "./pages/AIInsights"
import Anomalies from "./pages/Anomalies"
import NetworkBot from "./pages/NetworkBot"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/topology" element={<Topology />} />
          <Route path="/devices" element={<Devices />} />
          <Route path="/traffic" element={<Analytics />} />
          <Route path="/security" element={<Security />} />
          <Route path="/logs" element={<Logs />} />
          <Route path="/ai-insights" element={<AIInsights />} />
          <Route path="/anomalies" element={<Anomalies />} />
          <Route path="/bot" element={<NetworkBot />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}