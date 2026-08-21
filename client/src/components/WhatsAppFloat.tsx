/** Cerrajeros, capítulo uno — direct contact uses the verified public telephone in WhatsApp URL form; activation still needs business confirmation. */
import { MessageCircle, Send } from "lucide-react";
import { businessDetails } from "@/data/menu";

export function WhatsAppFloat() {
  return <a className="whatsapp-float" href={businessDetails.whatsappHref} target="_blank" rel="noreferrer" aria-label="Consultar por WhatsApp"><span className="whatsapp-icon"><MessageCircle size={22} /><i /></span><span className="whatsapp-copy"><strong>WhatsApp</strong><small>Consulta rápida</small></span><Send size={15} /></a>;
}
