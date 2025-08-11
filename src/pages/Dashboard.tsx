import { Link, useNavigate } from 'react-router-dom'
import { icon, logo } from '../assets/images'
import { useAuth } from '../app/auth-context'
import { useEffect, useState } from 'react'
import { getAvailableProductsCount, getSoldProductsCount, getViewsCount, getViewsPerDay } from '../services/metrics'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const initialChart = [] as { day: string; visitors: number }[]

function StatCard(props: { iconSrc: string; value: string; label: string; bgClass?: string }) {
  const { iconSrc, value, label, bgClass = 'bg-brand-blue-light' } = props
  return (
    <div className="bg-base-white rounded-[20px] pl-3 pr-7 py-4 flex items-center gap-4">
      <div className={`w-16 h-16 rounded-xl overflow-hidden grid place-items-center ${bgClass}`}>
        <img src={iconSrc} alt="icon" className="size-8" />
      </div>
      <div>
        <p className="font-title text-[28px] text-grayscale-400 leading-[1.2]">{value}</p>
        <p className="text-[12px] text-grayscale-300 leading-[1.2]">{label}</p>
      </div>
    </div>
  )
}

export default function Component() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [sold, setSold] = useState(0)
  const [available, setAvailable] = useState(0)
  const [visitors, setVisitors] = useState(0)
  const [chartData, setChartData] = useState(initialChart)

  useEffect(() => {
    Promise.all([
      getSoldProductsCount(),
      getAvailableProductsCount(),
      getViewsCount(),
      getViewsPerDay(),
    ]).then(([soldCount, availableCount, viewsCount, perDay]) => {
      setSold(soldCount)
      setAvailable(availableCount)
      setVisitors(viewsCount)
      setChartData(perDay.map((i) => ({ day: new Date(i.date).getDate().toString().padStart(2, '0'), visitors: i.amount })))
    })
  }, [])

  return (
    <div className="relative min-h-dvh bg-base-background">
      {/* Navbar */}
      <div className="h-20 bg-base-background sticky top-0">
        <div className="border-b border-base-shape h-full relative">
          <div className="absolute left-5 top-1/2 -translate-y-1/2 h-10 w-14 overflow-hidden">
            <img src={logo} alt="logo" className="h-10 w-auto" />
          </div>

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2">
            <div className="h-10 rounded-[10px] bg-base-shape px-4 flex items-center gap-2">
              <img src={icon.chartHistogram} className="size-5" alt="chart" />
              <span className="text-[14px] text-brand-orange-base">Dashboard</span>
            </div>
            <Link to="/products" className="h-10 rounded-[10px] px-4 flex items-center gap-2">
              <img src={icon.package} className="size-5" alt="package" />
              <span className="text-[14px] text-grayscale-300">Produtos</span>
            </Link>
          </div>

          <div className="absolute right-5 top-1/2 -translate-y-1/2 flex items-center gap-4">
            <button
              onClick={() => navigate('/products/new')}
              className="h-10 rounded-[10px] bg-brand-orange-base px-4 flex items-center gap-2 text-base-white"
            >
              <img src={icon.plusSign} className="size-5 invert brightness-0" alt="plus" />
              <span className="text-[14px]">Novo produto</span>
            </button>
            <button onClick={logout} title="Sair" className="size-10 grid place-items-center rounded-[10px] hover:bg-base-shape">
              <img src={icon.logout01} className="size-5" alt="logout" />
            </button>
            <div className="size-12 rounded-xl overflow-hidden">
              <div className="size-full rounded-xl bg-base-shape" />
            </div>
          </div>
        </div>
      </div>

      {/* Heading */}
      <div className="w-[1030px] mx-auto mt-16">
        <h1 className="font-title text-title-md text-gray-200">Últimos 30 dias</h1>
        <p className="text-[14px] text-grayscale-300">Confira as estatísticas da sua loja no último mês</p>
      </div>

      {/* Content */}
      <div className="w-[1030px] mx-auto mt-6 flex gap-6 h-[360px]">
        <div className="w-[239px] flex flex-col gap-[15px]">
          <StatCard iconSrc={icon.saleTag02} value={sold.toString()} label="Produtos vendidos" bgClass="bg-brand-blue-light" />
          <StatCard iconSrc={icon.store04} value={available.toString()} label="Produtos anunciados" bgClass="bg-brand-blue-light" />
          <StatCard iconSrc={icon.userMultiple} value={visitors.toString()} label="Pessoas visitantes" />
        </div>

        <div className="bg-base-white rounded-[20px] flex-1 py-6 px-6 relative">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-sm text-gray-200">Visitantes</h2>
            <div className="flex items-center gap-2">
              <img src={icon.calendar04} className="size-4" alt="calendar" />
              <span className="text-[10px] uppercase text-grayscale-200">26 de junho - 25 de julho</span>
            </div>
          </div>

          <div className="mt-7 h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ left: 24, right: 8, top: 8, bottom: 16 }}>
                <CartesianGrid stroke="#E5E7EB" vertical={false} />
                <YAxis ticks={[0, 50, 100, 150]} tick={{ fill: '#949494', fontSize: 12 }} axisLine={false} tickLine={false} />
                <XAxis dataKey="day" tick={{ fill: '#949494', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ stroke: '#5ec5fd', strokeWidth: 1 }} formatter={(v) => [`${v} visitantes`, ''] as any} />
                <Line type="monotone" dataKey="visitors" stroke="#5ec5fd" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}


