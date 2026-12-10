// Dados do cliente — fonte: Ficha do Google (Atacadão Ferrosul)
export const BUSINESS = {
  name: 'Atacadão Ferrosul',
  phoneDisplay: '(35) 93505-3811',
  phoneDigits: '5535935053811',
  address: 'Rua José Carbone Filho, 45 – Fração 2',
  neighborhood: 'Nossa Senhora de Fátima',
  city: 'São Lourenço – MG',
  cep: '37470-000',
  hours: 'Segunda a sexta, das 8h às 17h',
  serviceArea: 'São Lourenço, Pouso Alto, Itamonte, Cristina, Carmo de Minas e região (raio de 50 km)',
  instagram: 'https://www.instagram.com/atacadaoferrosul',
}

export const mapsQuery = encodeURIComponent('Atacadão Ferrosul, Rua José Carbone Filho, 45, São Lourenço - MG')
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`
export const mapsEmbed = `https://www.google.com/maps?q=${mapsQuery}&output=embed`

export const waLink = (text) =>
  `https://wa.me/${BUSINESS.phoneDigits}?text=${encodeURIComponent(text)}`

// Google Ads — configurado por variáveis de ambiente (Vercel > Settings > Environment Variables):
//   VITE_GADS_ID    = AW-123456789        (ID da tag do Google)
//   VITE_GADS_LABEL = AbC-D_efG-h12_34-567 (rótulo da conversão)
// Sem essas variáveis, nada é carregado nem enviado.
const ADS_ID = import.meta.env.VITE_GADS_ID
const ADS_LABEL = import.meta.env.VITE_GADS_LABEL

export function initAds() {
  if (!ADS_ID || window.gtag) return
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`
  document.head.appendChild(s)
  window.dataLayer = window.dataLayer || []
  window.gtag = function () { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', ADS_ID)
}

// Chamado em cada clique de contato (WhatsApp, telefone, rota, formulário)
export function trackConversion(kind) {
  try {
    if (typeof window.gtag !== 'function') return
    window.gtag('event', 'contact_click', { method: kind })
    if (ADS_ID && ADS_LABEL) window.gtag('event', 'conversion', { send_to: `${ADS_ID}/${ADS_LABEL}` })
  } catch { /* noop */ }
}
