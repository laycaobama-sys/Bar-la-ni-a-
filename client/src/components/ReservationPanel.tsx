/**
 * Cerrajeros, capítulo uno — reservation demonstration.
 * The form confirms the chosen details locally and then routes users to the restaurant's existing booking provider.
 */
import { FormEvent, useMemo, useState } from "react";
import { ArrowUpRight, Check, CalendarDays, CircleAlert, UsersRound } from "lucide-react";
import type { SiteLanguage } from "@/lib/i18n";
import { reservationTimesForDate } from "@/lib/businessStatus";
import { BrandMark } from "@/components/BrandMark";

export function ReservationPanel({ language }: { language: SiteLanguage }) {
  const firstDate = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const [date, setDate] = useState(firstDate);
  const [time, setTime] = useState("20:30");
  const [guests, setGuests] = useState("2");
  const [firstName, setFirstName] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const english = language === "en";
  const availability = useMemo(() => reservationTimesForDate(date), [date]);
  const formattedDate = date.split("-").reverse().join("/");
  const message = english
    ? `Hello La Niña Bar de Tapas team,

I would like to request a table. Please find my details below:

Name: ${firstName.trim()}
Contact: ${contact.trim() || "Available via this WhatsApp chat"}
Date: ${formattedDate}
Time: ${time}
Party size: ${guests} ${guests === "1" ? "person" : "people"}
${notes.trim() ? `Notes: ${notes.trim()}` : ""}

Could you please confirm availability? Thank you very much.`
    : `Hola, equipo de La Niña Bar de Tapas:

Me gustaría solicitar una mesa. Comparto los datos de la reserva:

Nombre: ${firstName.trim()}
Contacto: ${contact.trim() || "Disponible en este chat de WhatsApp"}
Fecha: ${formattedDate}
Hora: ${time}
Comensales: ${guests} ${guests === "1" ? "persona" : "personas"}
${notes.trim() ? `Notas: ${notes.trim()}` : ""}

¿Podéis confirmarme disponibilidad, por favor? Muchas gracias.`;
  const whatsappReservationHref = `https://wa.me/34624862598?text=${encodeURIComponent(message)}`;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!availability.times.includes(time)) return;
    setConfirmed(true);
    window.open(whatsappReservationHref, "_blank", "noopener,noreferrer");
  };

  const updateDate = (nextDate: string) => {
    const nextAvailability = reservationTimesForDate(nextDate);
    setDate(nextDate);
    setTime((current) => nextAvailability.times.includes(current) ? current : nextAvailability.times[0] ?? "");
    setConfirmed(false);
  };

  return <section id="reserva" className="reservation-section content-section">
    <div className="reservation-intro">
      <div className="section-label"><span>05</span><i /><p>{english ? "Reservations" : "Reserva"}</p></div>
      <h2>{english ? <>Save a table.<br /><i>You bring</i><br />the story.</> : <>Guarda mesa.<br /><i>La historia</i><br />la pones tú.</>}</h2>
      <p>{english ? "Enter your name, preferred time and party size. WhatsApp opens with the essential details already prepared for the restaurant." : "Añade tu nombre, el momento y el número de personas. WhatsApp se abre con los datos esenciales ya preparados para el restaurante."}</p>
      <div className="reservation-callout"><CalendarDays size={19} /><span>{english ? "The final word on the table always belongs to the restaurant." : "La última palabra sobre la mesa la tiene el restaurante."}</span></div>
    </div>

    <form className="reservation-form" onSubmit={submit}>
      <div className="form-topline"><BrandMark className="form-signet" alt="" /><span>LA NIÑA · C. CERRAJEROS, 6</span><em>{english ? "RESERVATIONS" : "RESERVAS"}</em></div>
      <div className="form-row form-row--identity">
        <label><span>{english ? "Name" : "Nombre"}</span><input type="text" autoComplete="name" value={firstName} onChange={(event) => { setFirstName(event.target.value); setConfirmed(false); }} placeholder={english ? "Your name" : "Tu nombre"} required /></label>
        <label><span>{english ? "Phone / WhatsApp" : "Teléfono / WhatsApp"}</span><input type="tel" autoComplete="tel" value={contact} onChange={(event) => { setContact(event.target.value); setConfirmed(false); }} placeholder={english ? "Your contact number" : "Tu número de contacto"} required /></label>
      </div>
      <label><span>{english ? "Date" : "Fecha"}</span><input type="date" min={firstDate} value={date} onChange={(event) => updateDate(event.target.value)} required /></label>
      <div className="form-row">
        <label><span>{english ? "Time" : "Hora"}</span><select value={time} disabled={!availability.times.length} onChange={(event) => { setTime(event.target.value); setConfirmed(false); }}><option value="">{availability.times.length ? (english ? "Choose a time" : "Elige una hora") : (english ? "No availability" : "Sin disponibilidad")}</option>{availability.times.map((option) => <option key={option}>{option}</option>)}</select></label>
        <label><span>{english ? "Guests" : "Personas"}</span><select value={guests} onChange={(event) => { setGuests(event.target.value); setConfirmed(false); }}>{["1", "2", "3", "4", "5", "6", "7", "8+"].map((option) => <option key={option}>{option}</option>)}</select></label>
      </div>
      <label><span>{english ? "Allergies or notes · optional" : "Alergias o notas · opcional"}</span><input type="text" value={notes} onChange={(event) => { setNotes(event.target.value); setConfirmed(false); }} placeholder={english ? "Tell us anything useful for the request" : "Indica lo necesario para la solicitud"} /></label>
      <div className={`reservation-availability ${availability.times.length ? "reservation-availability--valid" : "reservation-availability--blocked"}`} role="status"><CircleAlert size={15} /><span>{availability.times.length ? (english ? "Only available service times are shown for your selected date." : "Solo se muestran las horas de servicio disponibles para la fecha elegida.") : (english ? availability.reason ?? "The restaurant is closed on this date." : availability.reason ?? "El restaurante permanece cerrado esta fecha.")}</span></div>
      <button className="reserve-button reservation-submit" type="submit" disabled={!availability.times.length || !time}>{english ? "Open WhatsApp with my request" : "Abrir WhatsApp con mi solicitud"} <ArrowUpRight size={16} /></button>
      {confirmed && <div className="reservation-confirmation" role="status"><Check size={18} /><div><strong>{english ? `Request prepared for ${firstName.trim()}: ${formattedDate} · ${time} · ${guests} ${guests === "1" ? "person" : "people"}` : `Solicitud preparada para ${firstName.trim()}: ${formattedDate} · ${time} · ${guests} ${guests === "1" ? "persona" : "personas"}`}</strong><p>{english ? "Review and send the structured message in WhatsApp to complete your request." : "Revisa y envía el mensaje estructurado en WhatsApp para completar tu solicitud."}</p></div><a href={whatsappReservationHref} target="_blank" rel="noreferrer">{english ? "Open again" : "Abrir de nuevo"} <ArrowUpRight size={14} /></a></div>}
      <p className="form-disclaimer"><UsersRound size={14} /> {english ? "These details only draft this WhatsApp request; this page does not store them or confirm a table by itself." : "Estos datos solo redactan la solicitud de WhatsApp; esta página no los guarda ni confirma una mesa por sí sola."}</p>
    </form>
  </section>;
}
