import { useState } from 'react'
import { BUSINESS, mapsEmbed, mapsLink, waLink, trackConversion } from './config'
import { PRODUCTS, ALSO, GALLERY, WHY, AUDIENCE } from './data'

const img = (n) => `/img/${n}.webp`

function WhatsIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-1.700-.8-2.800-1.500-3.900-3.400-.3-.5.3-.5.8-1.500.1-.2 0-.4 0-.5l-.9-2.100c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.400s1 2.800 1.200 3c.1.2 2 3.100 4.900 4.300 1.800.8 2.500.9 3.400.7.5-.1 1.700-.7 1.900-1.400.2-.7.2-1.200.2-1.400-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2z" />
    </svg>
  )
}

function WaButton({ text, label, kind = 'whatsapp', className = '' }) {
  return (
    <a
      href={waLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackConversion(kind)}
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3.5 font-semibold text-steel-950 shadow-lg shadow-green-900/20 transition hover:bg-[#1fbd5a] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${className}`}
    >
      <WhatsIcon />
      {label}
    </a>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-steel-900/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#topo" className="flex items-center gap-2.5" aria-label={BUSINESS.name}>
          <img src="/img/logo-transparente.webp" alt={BUSINESS.name} width="600" height="241" className="h-11 w-auto" />
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
          <a href="#produtos" className="hover:text-white">Produtos</a>
          <a href="#garimpo" className="hover:text-white">Garimpo do pátio</a>
          <a href="#loja" className="hover:text-white">A loja</a>
          <a href="#local" className="hover:text-white">Como chegar</a>
        </nav>
        <a
          href={`tel:+${BUSINESS.phoneDigits}`}
          onClick={() => trackConversion('telefone')}
          className="whitespace-nowrap rounded-lg bg-forge px-4 py-2 text-sm font-bold text-steel-950 transition hover:bg-amber-400"
        >
          <span className="sm:hidden">Ligar agora</span>
          <span className="hidden sm:inline">Ligar {BUSINESS.phoneDisplay}</span>
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="topo" className="relative isolate overflow-hidden bg-steel-950">
      <img src={img('hero-telhas')} alt="" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-steel-950 via-steel-950/85 to-steel-950/30" />
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24 lg:py-28">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-forge/40 bg-forge/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-forge">
          <span className="h-1.5 w-1.5 rounded-full bg-forge" /> Telhas · São Lourenço – MG
        </p>
        <h1 className="font-display max-w-3xl text-4xl font-extrabold uppercase leading-[1.05] text-white sm:text-6xl">
          Telhas sanduíche, galvanizadas e galvalume com o <span className="text-forge">melhor preço</span>.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-slate-300">
          Telhas sanduíche (termoacústicas), galvanizadas e galvalume para casa, galpão e comércio — e tudo em ferro e aço pra sua obra: vergalhão, tela soldada, metalon, tubos e perfis. Peça seu orçamento agora, sem sair de casa.</p>
        <div className="mt-6 inline-flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl border border-forge/50 bg-forge/10 px-5 py-3">
          <span className="font-display text-3xl font-extrabold text-forge"><small className="mr-1 text-sm font-semibold uppercase text-slate-300">a partir de</small>R$ 36,00</span>
          <span className="text-sm text-slate-200">
            <strong className="block text-white">Telha trapezoidal galvalume</strong>
            o metro · valor sujeito a confirmação
          </span>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <WaButton text="Olá! Vim pelo Google e gostaria de um orçamento da telha trapezoidal galvalume (a partir de R$ 36,00 o metro)." label="Orçar telhas no WhatsApp" className="text-base" />
          <a
            href="#produtos"
            className="inline-flex items-center justify-center rounded-lg border border-white/25 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
          >
            Ver produtos
          </a>
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-slate-200">
          {['Atacado e varejo', 'Entregamos na região', BUSINESS.hours].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <svg viewBox="0 0 20 20" className="h-5 w-5 text-forge" fill="currentColor" aria-hidden="true"><path d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0z" /></svg>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Audience() {
  return (
    <div className="bg-forge">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 py-4 text-sm font-bold uppercase tracking-wide text-steel-950">
        <span className="opacity-70">Atendemos:</span>
        {AUDIENCE.map((a) => (<span key={a}>{a}</span>))}
      </div>
    </div>
  )
}

function Products() {
  return (
    <section id="produtos" className="mx-auto max-w-6xl px-5 py-20">
      <div className="max-w-2xl">
        <p className="text-sm font-bold uppercase tracking-widest text-forge-600">Catálogo</p>
        <h2 className="font-display mt-2 text-3xl font-extrabold uppercase text-steel-900 sm:text-4xl">O que você encontra aqui</h2>
        <p className="mt-3 text-slate-600">Preço e bitola variam por medida. Toque em “Orçar” e fale direto com a loja.</p>
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.map((p) => (
          <article key={p.name} className={`group relative overflow-hidden rounded-xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${p.featured ? 'border-forge ring-2 ring-forge sm:col-span-2' : 'border-slate-200'}`}>
            {p.featured && <span className="absolute left-3 top-3 z-10 rounded bg-forge px-3 py-1 font-display text-xs font-extrabold uppercase text-steel-950">Destaque · melhor preço</span>}
            <div className={`overflow-hidden bg-slate-200 ${p.featured ? 'aspect-[4/3] sm:aspect-[16/8]' : 'aspect-[4/3]'}`}>
              <img src={img(p.img)} alt={`${p.name} em estoque`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <div className="p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-2xl font-bold uppercase text-steel-900">{p.name}</h3>
                <span className="text-xs font-semibold text-slate-500">{p.sub}</span>
              </div>
              <p className="mt-1 text-sm text-slate-600">{p.use}</p>
              <a
                href={waLink(`Olá! Vim pelo Google. Quero um orçamento de ${p.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversion('whatsapp-produto')}
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-steel-900 underline decoration-forge decoration-2 underline-offset-4 hover:text-forge-600"
              >
                <WhatsIcon className="h-4 w-4" /> Orçar {p.name.toLowerCase()}
              </a>
            </div>
          </article>
        ))}
        <article className="flex flex-col justify-between gap-6 rounded-xl bg-steel-900 p-6 text-white lg:col-span-3 lg:flex-row lg:items-center">
          <div>
            <h3 className="font-display text-2xl font-bold uppercase text-forge">E muito mais</h3>
            <ul className="mt-3 space-y-1.5 text-slate-300 lg:flex lg:flex-wrap lg:gap-x-8 lg:space-y-0">
              {ALSO.map((a) => (<li key={a} className="flex gap-2"><span className="text-forge">▸</span>{a}</li>))}
            </ul>
            <p className="mt-4 text-sm text-slate-400">Não achou o que precisa? Pergunte — trabalhamos com muitas medidas.</p>
          </div>
          <WaButton text="Olá! Vim pelo Google. Vocês têm outros materiais além dos que estão no site?" label="Perguntar no WhatsApp" className="!py-3 text-sm lg:shrink-0" />
        </article>
      </div>
    </section>
  )
}

function Garimpo() {
  return (
    <section id="garimpo" className="bg-steel-900 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2">
        <div className="relative">
          <img src={img('cadeira')} alt="Cadeira giratória de escritório Marelli usada, com braços reguláveis" loading="lazy" className="aspect-[4/5] w-full rounded-xl object-cover" />
          <span className="absolute left-4 top-4 rotate-[-3deg] rounded bg-forge px-3 py-1 font-display text-lg font-extrabold uppercase text-steel-950">Garimpo</span>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-forge">Oportunidade no pátio</p>
          <h2 className="font-display mt-2 text-3xl font-extrabold uppercase sm:text-4xl">Cadeiras de escritório usadas e ferro por metro</h2>
          <p className="mt-4 text-slate-300">
            Chegaram cadeiras giratórias Marelli usadas, com braços reguláveis e base de 5 rodízios — boas para escritório, home office ou estudo. Retire na loja, sem frete e sem intermediário.
          </p>
          <p className="mt-3 text-slate-300">
            Também vendemos <strong className="text-white">ferro usado por metro</strong>: você leva só o corte que precisa e paga menos.
          </p>
          <WaButton text="Olá! Vim pelo Google. Tenho interesse nas cadeiras usadas / ferro usado. Quais as unidades e valores?" label="Consultar disponibilidade" className="mt-7" />
          <p className="mt-3 text-xs text-slate-400">Estoque limitado — consulte quantidade e valores.</p>
        </div>
      </div>
    </section>
  )
}

function Store() {
  return (
    <section id="loja" className="mx-auto max-w-6xl px-5 py-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-forge-600">Por que a Ferrosul</p>
          <h2 className="font-display mt-2 text-3xl font-extrabold uppercase text-steel-900 sm:text-4xl">Estoque à vista. Atendimento sem rodeio.</h2>
          <dl className="mt-8 space-y-6">
            {WHY.map((w) => (
              <div key={w.t} className="flex gap-4">
                <span className="mt-1 h-9 w-1.5 shrink-0 rounded bg-forge" />
                <div>
                  <dt className="font-display text-xl font-bold uppercase text-steel-900">{w.t}</dt>
                  <dd className="text-slate-600">{w.d}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {GALLERY.map((g, i) => (
            <img
              key={g.img}
              src={img(g.img)}
              alt={g.alt}
              loading="lazy"
              className={`w-full rounded-xl object-cover ${i === 0 ? 'col-span-2 aspect-[16/10]' : 'aspect-square'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function QuoteForm() {
  const [f, setF] = useState({ nome: '', produto: PRODUCTS[0].name, msg: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    trackConversion('formulario')
    const text = `Olá! Vim pelo Google.\nNome: ${f.nome}\nProduto: ${f.produto}\n${f.msg ? `Detalhes: ${f.msg}` : ''}`.trim()
    window.open(waLink(text), '_blank', 'noopener,noreferrer')
  }
  const field = 'mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-steel-900 outline-none transition focus:border-forge focus:ring-2 focus:ring-forge/40'
  return (
    <section id="orcamento" className="bg-gradient-to-br from-forge to-amber-500">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-extrabold uppercase leading-tight text-steel-950 sm:text-5xl">Orçamento em minutos</h2>
          <p className="mt-4 max-w-md text-lg text-steel-900/80">Diga o que precisa e as medidas. Você cai direto no WhatsApp da loja com a mensagem pronta.</p>
        </div>
        <form onSubmit={submit} className="rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
          <label className="block text-sm font-semibold text-steel-800">Seu nome
            <input required value={f.nome} onChange={set('nome')} autoComplete="name" className={field} placeholder="Como podemos te chamar?" />
          </label>
          <label className="mt-4 block text-sm font-semibold text-steel-800">O que você precisa?
            <select value={f.produto} onChange={set('produto')} className={field}>
              {[...PRODUCTS.map((p) => p.name), ...ALSO, 'Cadeira usada'].map((n) => (<option key={n}>{n}</option>))}
            </select>
          </label>
          <label className="mt-4 block text-sm font-semibold text-steel-800">Medidas e quantidade <span className="font-normal text-slate-500">(opcional)</span>
            <textarea rows={3} value={f.msg} onChange={set('msg')} className={field} placeholder="Ex.: 20 barras de vergalhão 10 mm" />
          </label>
          <button type="submit" className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-4 text-base font-bold text-steel-950 transition hover:bg-[#1fbd5a]">
            <WhatsIcon /> Enviar pelo WhatsApp
          </button>
          <p className="mt-3 text-center text-xs text-slate-500">Ao enviar, o WhatsApp abre com sua mensagem. Nada é enviado antes disso. Atendimento: {BUSINESS.hours.toLowerCase()}.</p>
        </form>
      </div>
    </section>
  )
}

function Location() {
  return (
    <section id="local" className="mx-auto max-w-6xl px-5 py-20">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-forge-600">Como chegar</p>
          <h2 className="font-display mt-2 text-3xl font-extrabold uppercase text-steel-900 sm:text-4xl">Venha buscar na loja</h2>
          <address className="mt-6 space-y-1 text-lg not-italic text-slate-700">
            <p className="font-semibold text-steel-900">{BUSINESS.name}</p>
            <p>{BUSINESS.address}</p>
            <p>Bairro {BUSINESS.neighborhood}</p>
            <p>{BUSINESS.city} · CEP {BUSINESS.cep}</p>
          </address>
          <p className="mt-4 text-slate-700"><strong>Entregamos em:</strong> {BUSINESS.serviceArea}. Consulte o frete pelo WhatsApp.</p>
          {BUSINESS.hours && <p className="mt-4 text-slate-700"><strong>Horário:</strong> {BUSINESS.hours}</p>}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a href={mapsLink} target="_blank" rel="noopener noreferrer" onClick={() => trackConversion('rota')} className="inline-flex items-center justify-center rounded-lg bg-steel-900 px-6 py-3.5 font-semibold text-white transition hover:bg-steel-800">
              Abrir rota no Google Maps
            </a>
            <a href={`tel:+${BUSINESS.phoneDigits}`} onClick={() => trackConversion('telefone')} className="inline-flex items-center justify-center rounded-lg border-2 border-steel-900 px-6 py-3 font-semibold text-steel-900 transition hover:bg-steel-900 hover:text-white">
              Ligar {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
        <iframe
          title="Mapa da Atacadão Ferrosul"
          src={mapsEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full rounded-xl border-0 shadow-md lg:h-full lg:min-h-[22rem]"
        />
      </div>
      <figure className="relative mt-8 overflow-hidden rounded-xl shadow-md">
        <img src={img('fachada')} alt="Fachada da Atacadão Ferrosul com a placa e o caminhão vermelho no pátio" width="1100" height="715" loading="lazy" className="aspect-[4/3] w-full object-cover sm:aspect-[16/8]" />
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-steel-950/90 to-transparent px-5 pb-4 pt-12 text-sm font-medium text-white sm:text-base">
          É fácil de achar: procure a placa da Ferrosul e o caminhão vermelho no pátio.
        </figcaption>
      </figure>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-steel-950 pb-28 pt-10 text-sm text-slate-400 sm:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 sm:flex-row sm:items-center sm:justify-between">
        <p><strong className="text-slate-200">{BUSINESS.name}</strong> · {BUSINESS.address}, {BUSINESS.neighborhood}, {BUSINESS.city}</p>
        <p>© {new Date().getFullYear()} {BUSINESS.name}. Valores e disponibilidade sujeitos a confirmação.</p>
      </div>
    </footer>
  )
}

function FloatingWa() {
  return (
    <a
      href={waLink('Olá! Vim pelo Google e gostaria de um orçamento.')}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackConversion('whatsapp-flutuante')}
      aria-label="Falar no WhatsApp"
      className="pulse-ring fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-4 font-bold text-steel-950 shadow-xl transition hover:scale-105"
    >
      <WhatsIcon className="h-6 w-6" />
      <span className="hidden sm:inline">Orçamento no WhatsApp</span>
    </a>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Audience />
        <Products />
        <Garimpo />
        <Store />
        <QuoteForm />
        <Location />
      </main>
      <Footer />
      <FloatingWa />
    </>
  )
}
