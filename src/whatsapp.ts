/**
 * WhatsApp para pedidos de orçamento de eventos.
 *
 * O número NÃO aparece escrito em lado nenhum do site (nem no HTML, nem no JSON-LD, nem no
 * llms.txt) e não está em texto simples neste repositório, que é público: fica guardado
 * de trás para a frente, em pedaços, e só é montado no momento do clique.
 * Isto evita que robôs e listas de spam o recolham. Quem carrega no botão vê o número
 * no WhatsApp, como em qualquer conversa.
 *
 * Para mudar o número: escrever os dígitos (com indicativo, sem "+") de trás para a frente
 * e partir em grupos de 3.
 */
const PARTS = ['590', '626', '469', '153'];

function number(): string {
  return PARTS.join('').split('').reverse().join('');
}

/** Abre o WhatsApp (app no telemóvel, WhatsApp Web no computador) com a mensagem já escrita. */
export function openWhatsApp(message: string) {
  const url = `https://wa.me/${number()}?text=${encodeURIComponent(message)}`;
  const win = window.open(url, '_blank', 'noopener,noreferrer');
  if (!win) window.location.href = url;
}
