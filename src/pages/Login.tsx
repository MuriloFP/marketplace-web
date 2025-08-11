import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate, Link } from 'react-router-dom'
import { logo, heroWave, heroCardChart, heroCardSaleTag, heroCardStore, heroProductBox, icon } from '../assets/images'
import { useAuth } from '../app/auth-context'

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

type FormValues = z.infer<typeof schema>

export default function Component() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  async function onSubmit(values: FormValues) {
    await login(values.email, values.password)
    navigate('/dashboard')
  }

  return (
    <div className="relative min-h-dvh bg-base-background">
      <div className="absolute inset-y-0 left-0 right-[calc(41.667%+41.833px)] overflow-hidden">
        <div className="relative h-[496px] w-[755px] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2">
          <img src={heroWave} alt="wave" className="absolute inset-0 size-full rotate-180 -scale-y-100" />
          <div className="absolute left-[443px] top-[360px] bg-base-white rounded-[20px] flex items-center gap-3 pl-3 pr-4 py-3">
            <div className="size-14 rounded-xl overflow-hidden bg-brand-blue-light grid place-items-center">
              <img src={icon.chartHistogram} alt="chart" className="size-7" />
            </div>
            <span className="text-[14px] text-grayscale-300 w-[132px] leading-[1.3]">Veja sua loja crescendo</span>
          </div>
          <img src={heroProductBox} alt="product" className="absolute top-[calc(50%+70.5px)] left-[calc(50%+65.5px)] -translate-x-1/2 -translate-y-1/2 w-[360px] h-[331px] object-cover" />
          <div className="absolute left-[341px] top-[54px] bg-base-white rounded-[20px] flex items-center gap-3 pl-3 pr-4 py-3">
            <div className="size-14 rounded-xl overflow-hidden bg-brand-blue-light grid place-items-center">
              <img src={icon.saleTag02} alt="sale tag" className="size-7" />
            </div>
            <span className="text-[14px] text-grayscale-300 w-[132px] leading-[1.3]">Acompanhe os produtos vendidos</span>
          </div>
          <div className="absolute left-[68px] top-[219px] bg-base-white rounded-[20px] flex items-center gap-3 pl-3 pr-4 py-3">
            <div className="size-14 rounded-xl overflow-hidden bg-brand-blue-light grid place-items-center">
              <img src={icon.store04} alt="store" className="size-7" />
            </div>
            <span className="text-[14px] text-grayscale-300 w-[132px] leading-[1.3]">Gerencie seus anúncios</span>
          </div>
          <div className="absolute left-10 top-10 flex items-center gap-5">
            <img src={logo} alt="logo" className="w-[90.361px] h-[68.645px]" />
            <div>
              <p className="font-title text-title-md text-gray-200">Marketplace</p>
              <p className="text-[16px] text-grayscale-400 leading-[1.2]">Painel de Vendedor</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute right-0 top-0 h-[768px] w-[611px] flex items-center justify-center p-6">
        <div className="bg-base-white rounded-[32px] h-full w-full px-20 py-[72px] flex flex-col justify-between overflow-hidden">
          <div className="flex flex-col gap-12 w-full">
            <div className="w-full">
              <h1 className="font-title text-title-md text-gray-200">Acesse sua conta</h1>
              <p className="text-[14px] text-grayscale-300 mt-2">Informe seu e-mail e senha para entrar</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 w-full">
              <label className="w-full">
                <span className="block text-[12px] text-grayscale-300 uppercase">E-mail</span>
                <div className="h-12 flex items-center gap-2 py-3.5 px-0.5">
                  <img src={icon.mail02} alt="mail" className="size-6" />
                  <input
                    type="email"
                    placeholder="Seu e-mail cadastrado"
                    className="flex-1 text-[16px] text-grayscale-200 placeholder:text-grayscale-200 outline-none bg-transparent"
                    {...register('email')}
                  />
                </div>
                <div aria-hidden className="border-b border-[--color-grayscale-100]" />
                {errors.email && (
                  <span className="text-[12px] text-semantic-error">{errors.email.message}</span>
                )}
              </label>

              <label className="w-full">
                <span className="block text-[12px] text-grayscale-300 uppercase">Senha</span>
                <div className="h-12 flex items-center gap-2 py-3.5 px-0.5">
                  <img src={icon.access} alt="lock" className="size-6" />
                  <input
                    type="password"
                    placeholder="Sua senha de acesso"
                    className="flex-1 text-[16px] text-grayscale-200 placeholder:text-grayscale-200 outline-none bg-transparent"
                    {...register('password')}
                  />
                  <img src={icon.view} alt="view" className="size-6" />
                </div>
                <div aria-hidden className="border-b border-[--color-grayscale-100]" />
                {errors.password && (
                  <span className="text-[12px] text-semantic-error">{errors.password.message}</span>
                )}
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className="h-14 bg-brand-orange-base rounded-[10px] text-base-white text-[16px] flex items-center justify-between px-5 disabled:opacity-60"
              >
                <span>Acessar</span>
                <img src={icon.arrowRight02} alt="arrow" className="size-6" />
              </button>
            </form>
          </div>

          <div className="w-full">
            <p className="text-[16px] text-grayscale-300">Ainda não tem uma conta?</p>
            <Link to="/register" className="mt-5 h-14 rounded-[10px] border border-brand-orange-base text-brand-orange-base text-[16px] flex items-center justify-between px-5">
              <span>Cadastrar</span>
              <img src={icon.arrowRight02} alt="arrow" className="size-6" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}


