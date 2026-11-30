/**
 * Medição com Vercel Web Analytics (sem cookies).
 * As visitas às páginas contam em todos os planos; os eventos personalizados abaixo
 * só aparecem no painel da Vercel nos planos Pro/Enterprise (no Hobby são ignorados).
 */
import { track } from '@vercel/analytics';

export type EventName = 'Uber Eats' | 'Pedir orçamento' | 'Copiar e-mail' | 'Google Maps' | 'Mudar idioma';

/** No máximo 2 propriedades por evento (limite do plano Pro). */
export function trackEvent(name: EventName, props?: Record<string, string>) {
  try {
    track(name, props);
  } catch {
    /* a medição nunca pode partir o site */
  }
}
