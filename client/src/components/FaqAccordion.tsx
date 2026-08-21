/** Cerrajeros, capítulo uno — accessible FAQ pliego with controlled accordion motion. */
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { SiteLanguage } from "@/lib/i18n";

const questions = {
  es: [
    ["¿Dónde está La Niña Bar de Tapas?", "En C. Cerrajeros, 6 · 28801 Alcalá de Henares, Madrid, a un paso del centro histórico."],
    ["¿Qué se puede pedir?", "La carta pública reúne desayunos, raciones para compartir, opciones frescas, tostas y cócteles."],
    ["¿Cómo se consultan alérgenos y disponibilidad?", "Usa la carta digital para orientarte y confirma con el equipo los alérgenos, precios, horario y disponibilidad del día."],
    ["¿Cómo se solicita una mesa?", "Selecciona fecha, hora y personas. WhatsApp se abrirá con la solicitud ya redactada para que la revises y la envíes al restaurante."],
  ],
  en: [
    ["Where is La Niña Bar de Tapas?", "At C. Cerrajeros, 6 · 28801 Alcalá de Henares, Madrid, a short walk from the historic centre."],
    ["What can I order?", "The public menu includes breakfast, sharing plates, fresh choices, open toasts and cocktails."],
    ["How do I check allergens and availability?", "Use the digital menu as a guide and confirm allergens, prices, opening hours and daily availability with the team."],
    ["How do I request a table?", "Choose a date, time and party size. WhatsApp opens with your request already drafted for you to review and send to the restaurant."],
  ],
} as const;

export function FaqAccordion({ language }: { language: SiteLanguage }) {
  const english = language === "en";
  return <section id="preguntas" className="faq-section content-section">
    <div className="faq-lead"><div className="section-label"><span>07</span><i /><p>{english ? "Questions from the bar" : "Preguntas de la barra"}</p></div><h2>{english ? <>The practical<br /><i>part, before</i><br />the first round.</> : <>Lo práctico,<br /><i>antes de</i><br />la primera ronda.</>}</h2><p>{english ? "A few useful answers before you come to La Niña Bar de Tapas." : "Respuestas útiles antes de venir a La Niña Bar de Tapas."}</p></div>
    <Accordion className="faq-list" type="single" collapsible defaultValue="faq-0">{questions[language].map(([question, answer], index) => <AccordionItem className="faq-item" value={`faq-${index}`} key={question}><AccordionTrigger className="faq-trigger"><span>{String(index + 1).padStart(2, "0")}</span><h3>{question}</h3></AccordionTrigger><AccordionContent className="faq-content"><p>{answer}</p></AccordionContent></AccordionItem>)}</Accordion>
  </section>;
}
