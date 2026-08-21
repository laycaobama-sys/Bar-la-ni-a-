/**
 * Cerrajeros, capítulo uno — source-led audiovisual gallery built from media supplied by the client.
 */
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";

const photoStories = [
  { src: "/manus-storage/img_2805_de546078.webp", alt: "Fachada de La Niña Bar de Tapas en Alcalá de Henares", chapter: "La llegada", title: "Una tarde en La Niña" },
  { src: "/manus-storage/img_2806_da954fdb.webp", alt: "Plato de tapas y copa de vino en el ambiente del local", chapter: "La mesa", title: "Vino, tapas y sobremesa" },
  { src: "/manus-storage/img_2807_4847c29e.webp", alt: "Carrito de coctelería frente al local", chapter: "La calle", title: "Las tardes empiezan aquí" },
  { src: "/manus-storage/img_2808_5dd95037.webp", alt: "Profesional sirviendo cerveza en la barra del local", chapter: "La barra", title: "El gesto de servir" },
  { src: "/manus-storage/img_2809_21a79094.webp", alt: "Rincón interior azul con espejo y lámpara del local", chapter: "El interior", title: "Luz de sobremesa" },
  { src: "/manus-storage/img_2810_e53d559e.webp", alt: "Barra del local con cerveza y profesional de sala", chapter: "El oficio", title: "La barra en marcha" },
];

const clips = [
  { src: "/manus-storage/01-torreznos-producto_18s_576x1024_31f21377.mp4", label: "Torreznos", title: "Producto al centro", duration: "18 s", poster: photoStories[1].src },
  { src: "/manus-storage/02-barra-cerveza-terraza_16s_576x1024_31b4ad14.mp4", label: "Barra", title: "Cerveza y terraza", duration: "16 s", poster: photoStories[5].src },
  { src: "/manus-storage/03-cocteleria-margaritas_10s_576x1024_732cd7fe.mp4", label: "Coctelería", title: "Margaritas de la casa", duration: "10 s", poster: photoStories[2].src },
  { src: "/manus-storage/04-desayunos-terraza_24s_576x1024_63a6f4ea.mp4", label: "Desayunos", title: "La mañana se alarga", duration: "24 s", poster: photoStories[4].src },
  { src: "/manus-storage/05-barra-conversacion_9s_576x1024_3950f3b0.mp4", label: "La barra", title: "Conversaciones con pausa", duration: "9 s", poster: photoStories[5].src },
  { src: "/manus-storage/06-brindis-ambiente_6s_576x1024_469d8b45.mp4", label: "Sobremesa", title: "Un brindis más", duration: "6 s", poster: photoStories[1].src },
  { src: "/manus-storage/SnapInsta.to_AQNRt28Y1_2Czp2mi9KZCp8FZxwStg7ILw7Rt7-Qt-hRxK0jJ9NWtSuBgWPfRdPTXQIGdi28FqZST5QmDPQZrJyH8y-jTFtr7B6x08U_3d8dd09b.mp4", label: "Momento 01", title: "El pulso del local", duration: "Clip", poster: photoStories[0].src },
  { src: "/manus-storage/SnapInsta.to_AQNfuM8tO1UNuOl5l9tFUcf_M38Ntcln976y8tLlr0mVYUyZQG_5-MyRKhnHpg2eSMhMszGBMWkmucLQKz-u03o_e7e41df5.mp4", label: "Momento 02", title: "Una escena de casa", duration: "Clip", poster: photoStories[3].src },
  { src: "/manus-storage/SnapInsta.to_AQNvdB-q-94kYDJboOmsGS9Yf-4D9VhZVIU1TLNCPLbQpG8GXfg66n4VHZ4JhcdEbgBuEe5bsxfJtJRwJJHaO7AO_4CXsQGUBFozUpo_1e599023.mp4", label: "Momento 03", title: "La noche toma forma", duration: "Clip", poster: photoStories[4].src },
  { src: "/manus-storage/SnapInsta.to_AQOe6GBdzQzxHDaWt31gcMBvY1XuaRhzytC_4S7Ru9HOt_MeIIJ2Lti065GPQLST42O8mUWrdWdvMuMW59P8vh0MpxbOord2J2vAT0Y_33e05695.mp4", label: "Momento 04", title: "Encuentro en la barra", duration: "Clip", poster: photoStories[5].src },
  { src: "/manus-storage/SnapInsta.to_AQPbrGpk1TJdHje9QRqZG9DId4xS5_oDhoh5bMxjVuE25ervMeP2ivtaSpyEuh0-CABbnVLmvIqg--Lp0J3yaY7RL01BMyEj5btYREE_8eb825e1.mp4", label: "Momento 05", title: "La tarde continúa", duration: "Clip", poster: photoStories[2].src },
];

export function MediaGallery() {
  const [active, setActive] = useState(0);
  const [activePhoto, setActivePhoto] = useState(0);
  const [paused, setPaused] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (paused) return;
    const interval = window.setInterval(() => setActive((current) => (current + 1) % clips.length), 8600);
    return () => window.clearInterval(interval);
  }, [paused]);

  useEffect(() => {
    if (paused) return;
    const interval = window.setInterval(() => setActivePhoto((current) => (current + 1) % photoStories.length), 5200);
    return () => window.clearInterval(interval);
  }, [paused]);

  useEffect(() => {
    setSoundEnabled(false);
  }, [active]);

  const clip = clips[active];
  const advance = (step: number) => {
    setSoundEnabled(false);
    setActive((current) => (current + step + clips.length) % clips.length);
  };
  const selectClip = (index: number) => {
    setSoundEnabled(false);
    setActive(index);
  };
  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    setPaused(next);
    if (videoRef.current) {
      videoRef.current.muted = !next;
      if (next) videoRef.current.play().catch(() => setSoundEnabled(false));
    }
  };
  return <section id="galeria" className="gallery-section content-section">
    <div className="gallery-copy">
      <div className="section-label"><span>03</span><i /><p>La galería</p></div>
      <h2>Lo que pasa<br /><i>cuando la barra</i><br />se enciende.</h2>
      <p>Una secuencia propia de La Niña: fachada, barra, mesa y las pequeñas escenas que construyen la tarde.</p>
      <a className="text-action" href="https://www.instagram.com/laninabardetapas" target="_blank" rel="noreferrer">Seguir el ritmo del local <ArrowUpRight size={17} /></a>
    </div>

    <div className="gallery-stage" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(soundEnabled)}>
      <div className="gallery-film" aria-live="polite">
        <video ref={videoRef} key={clip.src} className="gallery-video" src={clip.src} poster={clip.poster} autoPlay muted={!soundEnabled} loop playsInline preload="metadata" aria-label={`Vídeo de La Niña Bar de Tapas: ${clip.title}`} />
        <div className="gallery-film-meta"><span>{String(active + 1).padStart(2, "0")} / {String(clips.length).padStart(2, "0")}</span><strong>{clip.label}</strong><p>{clip.title}</p><button className={`gallery-sound ${soundEnabled ? "is-on" : ""}`} type="button" onClick={toggleSound} aria-pressed={soundEnabled} aria-label={soundEnabled ? "Desactivar sonido" : "Activar sonido"} title={soundEnabled ? "Desactivar sonido" : "Activar sonido"}>{soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}</button></div>
      </div>
      <div className="gallery-controls">
        <button onClick={() => advance(-1)} aria-label="Vídeo anterior"><ChevronLeft size={18} /></button>
        <div className="gallery-dots" aria-label="Elegir vídeo">{clips.map((item, index) => <button key={item.src} onClick={() => selectClip(index)} aria-label={`Ver ${item.title}`} className={index === active ? "active" : ""} />)}</div>
        <button onClick={() => advance(1)} aria-label="Vídeo siguiente"><ChevronRight size={18} /></button>
      </div>
      <div className="gallery-reel-index" aria-label="Índice de vídeos de La Niña">{clips.map((item, index) => <button key={item.src} type="button" onClick={() => selectClip(index)} className={index === active ? "active" : ""} aria-pressed={index === active}><span>{String(index + 1).padStart(2, "0")}</span><strong>{item.label}</strong><small>{item.duration}</small></button>)}</div>
      <p className="gallery-source-note">El reel avanza automáticamente. Al activar el sonido, se detiene el cambio de clip para no interrumpir la escucha.</p>
    </div>

    <div className="gallery-photo-deck" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(soundEnabled)}>
      <div className="photo-deck-heading"><span>Archivo de la casa · {String(activePhoto + 1).padStart(2, "0")} / {String(photoStories.length).padStart(2, "0")}</span><p>Las escenas también avanzan solas: una nueva imagen toma el foco cada pocos segundos.</p></div>
      <div className="photo-deck-grid">{photoStories.map((photo, index) => <figure key={photo.src} className={`photo-story photo-story--${index + 1} ${index === activePhoto ? "active" : ""}`}><button type="button" onClick={() => setActivePhoto(index)} aria-label={`Mostrar ${photo.title}`}><div><img src={photo.src} alt={photo.alt} width={index < 3 ? 1600 : 1440} height={index < 3 ? 2000 : 1920} loading="lazy" decoding="async" /><span>{String(index + 1).padStart(2, "0")}</span></div><figcaption><small>{photo.chapter}</small><strong>{photo.title}</strong></figcaption></button></figure>)}</div>
    </div>
  </section>;
}
