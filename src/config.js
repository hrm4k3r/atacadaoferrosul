// Dados do cliente — fonte: Ficha do Google (Atacadão Ferrosul)
export const BUSINESS = {
  name: 'Atacadão Ferrosul',
  phoneDisplay: '(35) 93505-3811',
  phoneDigits: '5535935053811',
  address: 'Rua José Carbone Filho, 45 – Fração 2',
  neighborhood: 'Nossa Senhora de Fátima',
  city: 'São Lourenço – MG',
  cep: '37470-000',
  // TODO: confirmar horário completo com o cliente (a Ficha só mostra "fecha às 17:00" no dia da consulta)
  hours: null,
  instagram: 'https://www.instagram.com/ferrosulaco',
}

export const mapsQuery = encodeURIComponent('Atacadão Ferrosul, Rua José Carbone Filho, 45, São Lourenço - MG')
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`
export const mapsEmbed = `https://www.google.com/maps?q=${mapsQuery}&output=embed`

export const waLink = (text) =>
  `https://wa.me/${BUSINESS.phoneDigits}?text=${encodeURIComponent(text)}`

// Google Ads: preencha com o ID/label de conversão (ex.: 'AW-123456789/AbC-D_efG-h12_34-567')
export const ADS_CONVERSION = ''

export function trackConversion(kind) {
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'contact_click', { method: kind })
      if (ADS_CONVERSION) window.gtag('event', 'conversion', { send_to: ADS_CONVERSION })
    }
  } catch { /* noop */ }
}
