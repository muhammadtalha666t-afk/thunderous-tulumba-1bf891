import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import {
  Wallet,
  BarChart3,
  TrendingUp,
  Briefcase,
  LayoutDashboard,
  PieChart,
  FileText,
  Bell,
  Settings,
  ChevronUp,
  ArrowUpRight,
  ArrowDownLeft,
  Plus,
} from 'lucide-react'

ChartJS.register(
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler,
)

export const Route = createFileRoute('/')({
  component: Home,
})

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const portfolioData = {
  labels: months,
  datasets: [
    {
      label: 'Portfolio Value ($)',
      data: [9200, 9500, 9800, 10200, 10800, 11100, 10700, 11400, 11900, 12100, 12300, 12450],
      borderColor: 'rgb(37, 99, 235)',
      backgroundColor: 'rgba(37, 99, 235, 0.08)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: 'rgb(37, 99, 235)',
      pointRadius: 4,
      pointHoverRadius: 6,
    },
  ],
}

const chartOptions = {
  responsive: true,
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (ctx: { parsed: { y: number } }) => `$${ctx.parsed.y.toLocaleString()}`,
      },
    },
  },
  scales: {
    y: {
      beginAtZero: false,
      ticks: {
        callback: (value: number | string) => `$${Number(value).toLocaleString()}`,
      },
      grid: { color: 'rgba(0,0,0,0.05)' },
    },
    x: { grid: { display: false } },
  },
}

const stats = [
  { title: 'Account Balance', value: '$10,000', icon: Wallet, color: 'bg-blue-600', trend: '+2.1%' },
  { title: 'Portfolio Value', value: '$12,450', icon: BarChart3, color: 'bg-emerald-600', trend: '+5.8%' },
  { title: 'Total Growth', value: '+24.5%', icon: TrendingUp, color: 'bg-violet-600', trend: '+1.2%' },
  { title: 'Active Investments', value: '5', icon: Briefcase, color: 'bg-amber-500', trend: '+1' },
]

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, active: true },
  { label: 'Portfolio', icon: PieChart, active: false },
  { label: 'Investment Plans', icon: TrendingUp, active: false },
  { label: 'Reports', icon: FileText, active: false },
  { label: 'Notifications', icon: Bell, active: false },
  { label: 'Settings', icon: Settings, active: false },
]

const activities = [
  { label: 'Portfolio updated', type: 'update', time: '2 mins ago', icon: ArrowUpRight, color: 'text-emerald-500' },
  { label: 'Monthly report generated', type: 'report', time: '1 hour ago', icon: FileText, color: 'text-blue-500' },
  { label: 'New investment opportunity added', type: 'new', time: '3 hours ago', icon: Plus, color: 'text-violet-500' },
  { label: 'Account profile updated', type: 'profile', time: 'Yesterday', icon: ArrowDownLeft, color: 'text-amber-500' },
]

const investments = [
  { name: 'S&P 500 Index', allocation: '40%', value: '$4,980', change: '+3.2%', up: true },
  { name: 'Tech Growth ETF', allocation: '25%', value: '$3,112', change: '+8.7%', up: true },
  { name: 'Bond Portfolio', allocation: '20%', value: '$2,490', change: '-0.4%', up: false },
  { name: 'Real Estate Fund', allocation: '15%', value: '$1,868', change: '+1.9%', up: true },
]

function Home() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar */}
      <nav className="bg-slate-900 text-white px-10 py-4 flex justify-between items-center shadow-lg">
        <div className="text-2xl font-bold tracking-tight">
          <span className="text-blue-400">Invest</span>Pro
        </div>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-sm font-bold">U</div>
          <div className="bg-slate-800 px-4 py-2 rounded-lg text-sm">Welcome, User</div>
        </div>
      </nav>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-slate-800 text-white min-h-full py-6 px-4 flex flex-col gap-2">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors w-full text-left ${
                item.active
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
              <p className="text-slate-500 text-sm mt-1">Welcome back! Here's your investment overview.</p>
            </div>
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              <Plus className="w-4 h-4" />
              New Investment
            </button>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
            {stats.map((stat) => (
              <div key={stat.title} className="bg-white rounded-xl shadow-sm p-6 flex items-start gap-4 border border-slate-100">
                <div className={`${stat.color} p-3 rounded-xl`}>
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">{stat.title}</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
                  <p className="text-xs text-emerald-600 font-semibold mt-1 flex items-center gap-1">
                    <ChevronUp className="w-3 h-3" />{stat.trend} this month
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
            {/* Performance Chart */}
            <div className="xl:col-span-2 bg-white rounded-xl shadow-sm p-6 border border-slate-100">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-base font-semibold text-slate-900">Performance Overview</h2>
                <span className="text-xs text-slate-400 bg-slate-100 px-3 py-1 rounded-full">Last 12 months</span>
              </div>
              {mounted && <Line data={portfolioData} options={chartOptions as never} />}
            </div>

            {/* Active Investments */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-100">
              <h2 className="text-base font-semibold text-slate-900 mb-4">Active Investments</h2>
              <div className="space-y-4">
                {investments.map((inv) => (
                  <div key={inv.name} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-800">{inv.name}</p>
                      <p className="text-xs text-slate-400">{inv.allocation} allocation</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-slate-900">{inv.value}</p>
                      <p className={`text-xs font-semibold ${inv.up ? 'text-emerald-500' : 'text-red-400'}`}>{inv.change}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-100">
            <h2 className="text-base font-semibold text-slate-900 mb-4">Recent Activity</h2>
            <div className="divide-y divide-slate-100">
              {activities.map((a) => (
                <div key={a.label} className="flex items-center gap-4 py-4">
                  <div className={`p-2 rounded-lg bg-slate-50 ${a.color}`}>
                    <a.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-800">{a.label}</p>
                    <p className="text-xs text-slate-400">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="text-center py-4 text-slate-400 text-sm bg-white border-t border-slate-100">
        © 2026 InvestPro Demo Platform
      </footer>
    </div>
  )
}
