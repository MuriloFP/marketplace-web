import { FormEvent, useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { icon, logo, productImageDefault } from '../assets/images'
import { Dropdown } from '../components/Dropdown'
import { useAuth } from '../app/auth-context'
import { listProducts, type Product } from '../services/products'

// UI ↔ API mapping
type UiStatus = 'anunciado' | 'vendido' | 'desativado' | 'all'
type ApiStatus = 'available' | 'sold' | 'cancelled'

const PRODUCTS: Product[] = []

function formatPrice(cents: number) {
  return (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function StatusTag({ status }: { status: ApiStatus }) {
  const bg =
    status === 'available' ? 'bg-brand-blue-dark' : status === 'sold' ? 'bg-semantic-success' : 'bg-grayscale-300'
  const label = status === 'available' ? 'anunciado' : status === 'sold' ? 'vendido' : 'desativado'
  return <span className={`${bg} text-base-white text-[10px] uppercase rounded-full px-2 py-1`}>{label}</span>
}

function CategoryTag({ category }: { category: string }) {
  return <span className="bg-grayscale-400 text-base-white text-[10px] uppercase rounded-full px-2 py-1">{category}</span>
}

export default function Component() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()
  const [q, setQ] = useState<string>(searchParams.get('q') ?? '')
  const [status, setStatus] = useState<UiStatus>((searchParams.get('status') as UiStatus) ?? 'all')

  const [items, setItems] = useState<Product[]>([])

  useEffect(() => {
    const mapped: ApiStatus | undefined =
      status === 'all' ? undefined : status === 'anunciado' ? 'available' : status === 'vendido' ? 'sold' : 'cancelled'
    listProducts({ q, status: mapped }).then(setItems)
  }, [q, status])

  function onApplyFilters(e: FormEvent) {
    e.preventDefault()
    const next = new URLSearchParams()
    if (q.trim()) next.set('q', q.trim())
    if (status !== 'all') next.set('status', status)
    setSearchParams(next)
  }

  return (
    <div className="relative min-h-dvh bg-base-background">
      {/* Navbar */}
      <div className="h-20 bg-base-background sticky top-0">
        <div className="border-b border-base-shape h-full relative">
          <div className="absolute left-5 top-1/2 -translate-y-1/2 h-10 w-14 overflow-hidden">
            <img src={logo} alt="logo" className="h-10 w-auto" />
          </div>

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2">
            <Link to="/dashboard" className="h-10 rounded-[10px] px-4 flex items-center gap-2">
              <img src={icon.chartHistogram} className="size-5" alt="chart" />
              <span className="text-[14px] text-grayscale-300">Dashboard</span>
            </Link>
            <div className="h-10 rounded-[10px] bg-base-shape px-4 flex items-center gap-2">
              <img src={icon.package} className="size-5" alt="package" />
              <span className="text-[14px] text-brand-orange-base">Produtos</span>
            </div>
          </div>

          <div className="absolute right-5 top-1/2 -translate-y-1/2 flex items-center gap-4">
            <button
              onClick={() => navigate('/products/new')}
              className="h-10 rounded-[10px] bg-brand-orange-base px-4 flex items-center gap-2 text-base-white"
            >
              <img src={icon.plusSign} className="size-5" alt="plus" />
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
        <h1 className="font-title text-title-md text-gray-200">Seus produtos</h1>
        <p className="text-[14px] text-grayscale-300">Acesse gerencie a sua lista de produtos à venda</p>
      </div>

      {/* Content */}
      <div className="w-[1030px] mx-auto mt-6 flex gap-6">
        {/* Filter panel */}
        <aside className="w-[327px] bg-base-white rounded-[20px] p-6 flex flex-col gap-6">
          <h2 className="font-title text-title-sm text-grayscale-300">Filtrar</h2>
          <form onSubmit={onApplyFilters} className="flex flex-col gap-10">
            <div className="flex flex-col gap-5">
              <label className="w-full">
                <div className="h-12 flex items-center gap-2 py-3.5 px-0.5">
                  <img src={icon.search01} alt="search" className="size-6" />
                  <input
                    type="text"
                    placeholder="Pesquisar"
                    className="flex-1 text-[16px] text-grayscale-200 placeholder:text-grayscale-200 outline-none bg-transparent"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                  />
                </div>
                <div aria-hidden className="border-b border-[--color-grayscale-100]" />
              </label>

              <div className="w-full">
                <div className="flex items-center gap-2">
                  <img src={icon.saleTag02} alt="status" className="size-6" />
                  <Dropdown
                    value={status}
                    onChange={(v) => setStatus(v)}
                    options={[
                      { value: 'all', label: 'Status' },
                      { value: 'anunciado', label: 'Anunciado' },
                      { value: 'vendido', label: 'Vendido' },
                      { value: 'desativado', label: 'Desativado' },
                    ]}
                    className="flex-1"
                  />
                </div>
              </div>
            </div>

            <button type="submit" className="h-14 bg-brand-orange-base rounded-[10px] text-base-white text-[16px] flex items-center justify-center gap-3 px-5">
              <span>Aplicar filtro</span>
            </button>
          </form>
        </aside>

        {/* List */}
        <section className="w-[679px] flex flex-wrap gap-4 content-start">
          {items.map((p) => (
            <article key={p.id} className="relative w-[331px] bg-base-white rounded-[20px] p-1 overflow-hidden">
              <div className="h-36 w-full rounded-2xl bg-center bg-cover" style={{ backgroundImage: `url(${p.imageUrl ?? productImageDefault})` }} />
              <div className="px-3 pt-3 pb-4 flex flex-col gap-2">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[16px] text-grayscale-400">{p.title}</h3>
                  <div className="flex items-baseline gap-1 text-[16px] text-grayscale-500">
                    <span className="text-[12px] uppercase">R$</span>
                    <span className="font-title text-[18px]">{formatPrice(p.priceInCents).replace('R$\u00a0', '')}</span>
                  </div>
                </div>
                <p className="text-[14px] text-grayscale-300 leading-[1.2] line-clamp-2 max-h-9">{p.description}</p>
              </div>
              <div className="absolute right-3 top-3 flex items-center gap-1">
                <StatusTag status={p.status} />
                <CategoryTag category={p.category} />
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  )
}


