import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { icon, logo } from '../assets/images'
import { Dropdown } from '../components/Dropdown'
import { api } from '../lib/api'
import { uploadImage } from '../services/upload'

const schema = z.object({
  title: z.string().min(2, 'Informe o título'),
  price: z.string().min(1, 'Informe o valor'),
  description: z.string().min(5, 'Informe a descrição'),
  category: z.string().min(1, 'Selecione a categoria'),
})

type FormValues = z.infer<typeof schema>

function parseBRLToCents(input: string): number {
  const normalized = input.replace(/\./g, '').replace(/,/, '.')
  const num = Number(normalized)
  if (Number.isNaN(num)) return 0
  return Math.round(num * 100)
}

export default function Component() {
  const navigate = useNavigate()
  const params = useParams<{ id?: string }>()
  const isEdit = useMemo(() => Boolean(params.id), [params.id])

  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [status, setStatus] = useState<'available' | 'sold' | 'cancelled'>('available')
  const isLocked = status !== 'available'

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: '',
      price: '0,00',
      description: '',
      category: '',
    },
  })

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) {
      setImagePreview(URL.createObjectURL(file))
      setImageFile(file)
    }
  }

  function handlePriceInput(e: React.ChangeEvent<HTMLInputElement>) {
    let value = e.target.value
    value = value.replace(/[^\d,\.]/g, '')
    value = value.replace(/\./g, '')
    const parts = value.split(',')
    if (parts.length > 2) {
      value = parts[0] + ',' + parts.slice(1).join('')
    }
    setValue('price', value)
  }

  async function onSubmit(values: FormValues) {
    const priceInCents = parseBRLToCents(values.price)
    let imageUrl: string | undefined
    if (imageFile) {
      imageUrl = await uploadImage(imageFile)
    }
    if (isEdit) {
      // placeholder update
      await api.put(`/products/${params.id}`, {
        title: values.title,
        priceInCents,
        description: values.description,
        category: values.category,
        status,
        imageUrl,
      })
    } else {
      // placeholder create
      await api.post('/products', {
        title: values.title,
        priceInCents,
        description: values.description,
        category: values.category,
        status,
        imageUrl,
      })
    }
    navigate('/products')
  }

  function handleMarkSold() {
    setStatus('sold')
  }
  function handleDisable() {
    setStatus('cancelled')
  }
  function handleReactivate() {
    setStatus('available')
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
            <Link to="/products" className="h-10 rounded-[10px] px-4 flex items-center gap-2">
              <img src={icon.package} className="size-5" alt="package" />
              <span className="text-[14px] text-grayscale-300">Produtos</span>
            </Link>
          </div>

          <div className="absolute right-5 top-1/2 -translate-y-1/2 flex items-center gap-4">
            <button className="h-10 rounded-[10px] bg-brand-orange-base px-4 flex items-center gap-2 text-base-white">
              <img src={icon.plusSign} className="size-5" alt="plus" />
              <span className="text-[14px]">Novo produto</span>
            </button>
            <div className="size-12 rounded-xl overflow-hidden">
              <div className="size-full rounded-xl bg-base-shape" />
            </div>
          </div>
        </div>
      </div>

      {/* Heading */}
      <div className="w-[1030px] mx-auto mt-16 flex items-end justify-center gap-6">
        <div className="flex-1">
          <div className="inline-flex items-center gap-2 text-brand-orange-base">
            <img src={icon.arrowLeft02} alt="voltar" className="size-5" />
            <Link to="/products" className="text-[14px]">Voltar</Link>
          </div>
          <h1 className="font-title text-title-md text-gray-200 mt-2">{isEdit ? 'Editar produto' : 'Novo produto'}</h1>
          <p className="text-[14px] text-grayscale-300">{isEdit ? 'Gerencie as informações do produto cadastrado' : 'Cadastre um produto para venda no marketplace'}</p>
        </div>
        {isEdit && (
          <div className="flex items-center gap-4 pr-3">
            {status !== 'sold' ? (
              <button onClick={handleMarkSold} className="inline-flex items-center gap-2 text-brand-orange-base text-[14px]">
                <img src={icon.tick02} alt="sold" className="size-5" />
                <span>Marcar como vendido</span>
              </button>
            ) : (
              <button onClick={handleReactivate} className="inline-flex items-center gap-2 text-brand-orange-base text-[14px]">
                <img src={icon.tick02} alt="unsold" className="size-5" />
                <span>Desmarcar vendido</span>
              </button>
            )}
            {status !== 'cancelled' ? (
              <button onClick={handleDisable} className="inline-flex items-center gap-2 text-brand-orange-base text-[14px]">
                <img src={icon.unavailable} alt="disable" className="size-5" />
                <span>Desativar anúncio</span>
              </button>
            ) : (
              <button onClick={handleReactivate} className="inline-flex items-center gap-2 text-brand-orange-base text-[14px]">
                <img src={icon.unavailable} alt="enable" className="size-5" />
                <span>Reativar anúncio</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="w-[1030px] mx-auto mt-6 flex gap-6">
        {/* Image upload */}
        <div className="w-[415px] h-[340px] rounded-[20px] bg-base-shape relative overflow-hidden">
          {imagePreview ? (
            // eslint-disable-next-line jsx-a11y/alt-text
            <img src={imagePreview} className="absolute inset-0 size-full object-cover" />
          ) : (
            <label className="absolute inset-0 grid place-items-center cursor-pointer">
              <div className="flex flex-col items-center gap-4 w-[159px] text-center">
                <img src={icon.imageUpload} alt="upload" className="size-10" />
                <span className="text-[14px] text-grayscale-300">Selecione a imagem do produto</span>
              </div>
              <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} disabled={isLocked} />
            </label>
          )}
        </div>

        {/* Form box */}
        <div className="flex-1 bg-base-white rounded-[20px] p-8">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-sm text-grayscale-300">Dados do produto</h2>
            {isEdit && (
              <span
                className="px-2 py-1 rounded-full text-[10px] uppercase text-base-white"
                style={{ backgroundColor: status === 'available' ? '#0095e5' : status === 'sold' ? '#28a745' : '#666666' }}
              >
                {status === 'available' ? 'anunciado' : status === 'sold' ? 'vendido' : 'desativado'}
              </span>
            )}
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 flex flex-col gap-10">
            <div className="flex flex-wrap gap-5">
              <label className="flex-1 min-w-[240px]">
                <span className="block text-[12px] text-grayscale-300 uppercase">Título</span>
                <div className="h-12 flex items-center gap-2 py-3.5 px-0.5">
                  <input
                    type="text"
                    placeholder="Nome do produto"
                    className="flex-1 text-[16px] text-grayscale-200 placeholder:text-grayscale-200 outline-none bg-transparent"
                    {...register('title')}
                    disabled={isLocked}
                  />
                </div>
                <div aria-hidden className="border-b border-[--color-grayscale-100]" />
                {errors.title && <span className="text-[12px] text-semantic-error">{errors.title.message}</span>}
              </label>

              <label className="w-[200px]">
                <span className="block text-[12px] text-grayscale-300 uppercase">Valor</span>
                <div className="h-12 flex items-center gap-2 py-3.5 px-0.5">
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="R$ 0,00"
                    className="flex-1 text-[16px] text-grayscale-200 placeholder:text-grayscale-200 outline-none bg-transparent"
                    {...register('price')}
                    onChange={handlePriceInput}
                    disabled={isLocked}
                  />
                </div>
                <div aria-hidden className="border-b border-[--color-grayscale-100]" />
                {errors.price && <span className="text-[12px] text-semantic-error">{errors.price.message}</span>}
              </label>

              <label className="w-[527px] max-w-full">
                <span className="block text-[12px] text-grayscale-300 uppercase">Descrição</span>
                <div className="py-3.5 px-0.5">
                  <textarea
                    placeholder="Escreva detalhes sobre o produto, tamanho, características"
                    rows={3}
                    className="w-full resize-none text-[16px] text-grayscale-200 placeholder:text-grayscale-200 outline-none bg-transparent"
                    {...register('description')}
                    disabled={isLocked}
                  />
                </div>
                <div aria-hidden className="border-b border-[--color-grayscale-100]" />
                {errors.description && (
                  <span className="text-[12px] text-semantic-error">{errors.description.message}</span>
                )}
              </label>

              <div className="w-[527px] max-w-full">
                <span className="block text-[12px] text-grayscale-300 uppercase">Categoria</span>
                <div className="h-12 flex items-center gap-2 py-3.5 px-0.5">
                  <Dropdown
                    value={watch('category') as any}
                    onChange={(v) => setValue('category', v)}
                    disabled={isLocked}
                    options={[
                      { value: 'móvel', label: 'Móvel' },
                      { value: 'vestuário', label: 'Vestuário' },
                      { value: 'papelaria', label: 'Papelaria' },
                      { value: 'outros', label: 'Outros' },
                    ]}
                    placeholder="Selecione"
                    className="flex-1"
                  />
                </div>
                {errors.category && <span className="text-[12px] text-semantic-error">{errors.category.message}</span>}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link to="/products" className="h-12 flex-1 rounded-[10px] border border-brand-orange-base text-brand-orange-base text-[16px] flex items-center justify-center px-5">
                Cancelar
              </Link>
              <button type="submit" disabled={isSubmitting || isLocked} className="h-12 flex-1 rounded-[10px] bg-brand-orange-base text-base-white text-[16px] flex items-center justify-center px-5 disabled:opacity-60">
                {isEdit ? 'Salvar e atualizar' : 'Salvar e publicar'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}


