/**
 * Cerrajeros, capítulo uno — source-linked excerpts, never generated testimonials.
 */
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

const sourceUrl = "https://www.google.com/maps/place/La+Ni%C3%B1a+Bar+de+Tapas/@40.4821129,-3.3647731,17z/data=!3m1!4b1!4m6!3m5!1s0xd4249fdec104e73:0x3182bef20ecf51ee!8m2!3d40.4821129!4d-3.3647731!16s%2Fg%2F11ybrlx109?hl=es&entry=ttu";
const reviews = [
  { author: "Jaime Millán Delgado", date: "Hace 2 meses", quote: "Establecimiento de hostelería que nos recuerda a las antiguas tabernas de antaño. Carta sencilla con materias primas de excelente calidad. Las migas alcalainas son espectaculares, al igual que los champiñones con jamón, sin olvidarnos de las tostas una delicia." },
  { author: "yanet rodriguez lopez", date: "Hace 7 meses", quote: "Desde que entras, se nota que es un sitio especial. El ambiente es agradable, cuidado y con ese punto que te hace sentir cómodo desde el primer momento." },
  { author: "Enrique Santamaría", date: "Hace 5 meses", quote: "Sobresaliente bar de tapas para tomar algo en el centro de Alcalá. La ubicación es excelente (calle Cerrajeros) y su terraza tiene mesas altas y bajas." },
];

export function ReviewCarousel() {
  const [active, setActive] = useState(0);
  useEffect(() => { const interval = window.setInterval(() => setActive((current) => (current + 1) % reviews.length), 8000); return () => window.clearInterval(interval); }, []);
  const review = reviews[active];
  const move = (step: number) => setActive((current) => (current + step + reviews.length) % reviews.length);
  return <section id="resenas" className="reviews-section content-section">
    <div className="reviews-intro"><div className="section-label"><span>05</span><i /><p>Lo que se dice</p></div><h2>La mesa deja<br /><i>su propia</i><br />historia.</h2><p>Extractos literales de reseñas públicas visibles en Google Maps el 18 de agosto de 2026. Son opiniones individuales, enlazadas a su fuente.</p><div className="reviews-score"><strong>4,6</strong><span><span>{[0, 1, 2, 3, 4].map((star) => <Star key={star} size={13} fill="currentColor" />)}</span>147 reseñas observadas</span></div><a className="google-review-action" href={sourceUrl} target="_blank" rel="noreferrer">Escribir una reseña en Google <ArrowUpRight size={15} /></a></div>
    <div className="review-stage"><div className="review-signet" aria-hidden="true"><BrandMark className="review-mark" alt="" /><i>LA NIÑA · ALCALÁ</i></div><article className="review-card" aria-live="polite"><Quote size={29} /><p>“{review.quote}”</p><footer><div><strong>{review.author}</strong><span>Google Maps · {review.date}</span></div><a href={sourceUrl} target="_blank" rel="noreferrer">Fuente <ArrowUpRight size={15} /></a></footer></article><div className="review-controls"><button onClick={() => move(-1)} aria-label="Reseña anterior"><ChevronLeft size={18} /></button><span>{String(active + 1).padStart(2, "0")} / {String(reviews.length).padStart(2, "0")}</span><button onClick={() => move(1)} aria-label="Reseña siguiente"><ChevronRight size={18} /></button></div></div>
  </section>;
}
