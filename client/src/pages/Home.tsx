/**
 * Cerrajeros, capítulo uno — paper, sangria red, asymmetry and restrained motion.
 */
import { useEffect, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, BookOpen, CalendarDays, CircleAlert, Clock3, Compass, Instagram, MapPin, Menu, Music2, Phone, Sparkles, X } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { businessDetails, menuSections, socialProfiles } from "@/data/menu";
import { MediaGallery } from "@/components/MediaGallery";
import { ReservationPanel } from "@/components/ReservationPanel";
import { MenuExplorer } from "@/components/MenuExplorer";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { LanguageToggle } from "@/components/LanguageToggle";
import { FaqAccordion } from "@/components/FaqAccordion";
import { officialLogo } from "@/components/BrandMark";
import { siteCopy, translateCategory, translateDescription, translateMenuName, type SiteLanguage } from "@/lib/i18n";
import { getBusinessStatus, getHolidayBanner, getLiveStatusLabel } from "@/lib/businessStatus";

const assets = {
  hero: "/manus-storage/img_2805_de546078.webp",
  seal: officialLogo,
  tapas: "/manus-storage/img_2806_da954fdb.webp",
  breakfast: "/manus-storage/img_2807_4847c29e.webp",
  cocktail: "/manus-storage/img_2808_5dd95037.webp",
};
const highlights = [["Migas alcalaínas", "12,00 €"], ["Tortilla de queso de cabra", "18,00 €"], ["Pulpo a la gallega", "21,00 €"]];

function Label({ chapter, children }: { chapter: string; children: ReactNode }) {
  return <div className="section-label"><span>{chapter}</span><i /><p>{children}</p></div>;
}

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.17 }} transition={{ duration: .66, delay, ease: [0.23, 1, 0.32, 1] }}>{children}</motion.div>;
}

function AllergenIndicator({ language }: { language: SiteLanguage }) {
  const english = language === "en";
  const helper = english ? "Allergen information is pending kitchen confirmation. Please ask the team before ordering." : "La información de alérgenos está pendiente de validación por cocina. Consulta al equipo antes de pedir.";
  return <span className="allergen-indicator" tabIndex={0} data-tooltip={helper} aria-label={helper}><CircleAlert size={12} /> {english ? "Allergens: ask us" : "Alergenos: consultar"}</span>;
}

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("compartir");
  const [scrolled, setScrolled] = useState(false);
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const [language, setLanguage] = useState<SiteLanguage>(() => (localStorage.getItem("la-nina-language") as SiteLanguage) === "en" ? "en" : "es");
  const { scrollY } = useScroll();
  const heroShift = useTransform(scrollY, [0, 650], [0, 86]);
  const heroGlow = useTransform(scrollY, [0, 600], [1, .28]);
  const selected = menuSections.find((section) => section.id === activeSection) ?? menuSections[1];
  const copy = siteCopy[language];

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 38);
    handler(); window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("la-nina-language", language);
  }, [language]);

  useEffect(() => {
    const timer = window.setInterval(() => setCurrentDate(new Date()), 60 * 1000);
    return () => window.clearInterval(timer);
  }, []);

  const originalDay = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"][currentDate.getDay()];
  const todayLabel = new Intl.DateTimeFormat(language === "en" ? "en-GB" : "es-ES", { weekday: "long", day: "numeric", month: "long" }).format(currentDate);
  const businessStatus = getBusinessStatus(currentDate);
  const liveStatusLabel = getLiveStatusLabel(currentDate, language);
  const holidayBanner = getHolidayBanner(currentDate);

  return <div className="site-shell">
    <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
      <a className="brand-lockup" href="#inicio" aria-label="La Niña Bar de Tapas, inicio"><img src={assets.seal} alt="" /><span><strong>LA NIÑA</strong><em>BAR · TAPAS</em></span></a>
      <nav className="desktop-nav" aria-label="Navegación principal"><a href="#carta">{copy.nav.menu}</a><a href="#galeria">{copy.nav.gallery}</a><a href="#encuentranos">{copy.nav.find}</a></nav>
      <LanguageToggle language={language} onChange={setLanguage} />
      <div className={`header-live-status ${businessStatus.open ? "is-open" : "is-closed"}`} aria-live="polite"><span /><p>{liveStatusLabel}</p></div>
      <a className="reserve-button reserve-button--header" href="#reserva">{copy.nav.reserve} <ArrowUpRight size={15} /></a>
      <button className="mobile-menu-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}>{mobileOpen ? <X size={22} /> : <Menu size={22} />}</button>
    </header>

    {mobileOpen && <nav className="mobile-nav" aria-label="Navegación móvil">
      {[['home', '#casa'], ['menu', '#carta'], ['reviews', '#resenas'], ['gallery', '#galeria'], ['find', '#encuentranos']].map(([label, href]) => <a key={label} href={href} onClick={() => setMobileOpen(false)}>{copy.nav[label as keyof typeof copy.nav]}</a>)}
      <LanguageToggle language={language} onChange={setLanguage} />
      <a className="reserve-button" href="#reserva" onClick={() => setMobileOpen(false)}>{copy.nav.reserve} <ArrowUpRight size={15} /></a>
    </nav>}

    {holidayBanner && <div className={`site-holiday-banner site-holiday-banner--${holidayBanner.kind}`} role="status"><Sparkles size={15} /><p><strong>{holidayBanner.kind === "special" ? (language === "en" ? "Special opening hours" : "Horario especial") : (language === "en" ? "Holiday notice" : "Aviso de festivo")}</strong><span>{holidayBanner.title} · {holidayBanner.detail}</span></p><a href="#encuentranos">{language === "en" ? "Check opening hours" : "Ver horarios"} <ArrowDownRight size={14} /></a></div>}

    <main>
      <section id="inicio" className="hero-section">
        <motion.div className="hero-image-wrap" style={{ y: heroShift }}><img src={assets.hero} alt="Barra cálida de una propuesta gastronómica de tapas" className="hero-image" width={1600} height={2000} fetchPriority="high" /><div className="hero-image-overlay" /></motion.div>
        <motion.div className="hero-grain" style={{ opacity: heroGlow }} />
        <div className="hero-copy">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .16, duration: .55 }} className="hero-kicker"><span className="pulse-dot" /> C. CERRAJEROS, 6 · ALCALÁ DE HENARES</motion.p>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18, duration: .48 }} className={`hero-live-status ${businessStatus.open ? "is-open" : "is-closed"}`}><span />{liveStatusLabel}</motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .19, duration: .52 }} className="hero-house-seal"><img src={assets.seal} alt="Logotipo oficial de La Niña Bar · Tapas" /><span><strong>LA NIÑA</strong><em>BAR · TAPAS · ALCALÁ</em></span><i>01</i></motion.div>
          <motion.div initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .35, duration: .7, ease: [0.23, 1, 0.32, 1] }} className="hero-brand-emblem" aria-hidden="true"><img src={assets.seal} alt="" /><span>LA NIÑA · CERRAJEROS 06</span></motion.div>
          <motion.h1 initial={{ opacity: 0, y: 38 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .22, duration: .85, ease: [0.23, 1, 0.32, 1] }}>{copy.hero.line1}<br /><i>{copy.hero.line2}</i><br />{copy.hero.line3}</motion.h1>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .48, duration: .6 }}><a className="reserve-button" href="#reserva">{language === "en" ? "Reserve via WhatsApp" : "Reservar por WhatsApp"} <ArrowUpRight size={16} /></a><a className="text-action text-action--light" href="#carta">{language === "en" ? "Explore the digital menu" : "Explorar carta digital"} <ArrowDownRight size={17} /></a></motion.div>
        </div>
        <div className="hero-footnote">{language === "en" ? "BREAKFAST · TAPAS · COCKTAILS · AFTER-LUNCH" : "DESAYUNO · TAPAS · COPAS · SOBREMESA"}</div><div className="hero-image-note">{copy.hero.note}</div><a className="hero-scroll" href="#casa"><span>{copy.hero.scroll}</span><i /></a>
      </section>

      <section id="casa" className="intro-section content-section">
        <div className="intro-marker">{copy.intro.marker.split("\n").map((line, index) => <span key={`${line}-${index}`}>{line}<br /></span>)}</div>
        <Reveal className="intro-main"><div className="chapter-mark-row"><Label chapter="00">{copy.intro.chapter}</Label><img className="chapter-seal" src={assets.seal} alt="" /></div><h2>{copy.intro.title1}<br />{language === "en" ? <i>{copy.intro.title2}</i> : <>cuando <i>nadie tiene prisa.</i></>}</h2></Reveal>
        <Reveal delay={.1} className="intro-copy"><p>{copy.intro.body}</p><a className="text-action" href="#carta">{copy.intro.action} <ArrowDownRight size={18} /></a></Reveal>
        <Reveal delay={.18} className="intro-photo"><img src={assets.tapas} alt={language === "en" ? "Editorial selection of Spanish tapas on a table" : "Selección editorial de tapas españolas sobre una mesa"} width={1600} height={2000} loading="lazy" decoding="async" /><div className="photo-caption"><span>02</span> {copy.intro.caption}</div></Reveal>
      </section>

      <section className="hours-ribbon" aria-label="Ritmo del local"><div><Sparkles size={18} /><span>{copy.rhythm}</span></div><div><Sparkles size={18} /><span>{copy.rhythm}</span></div></section>

      <aside className="city-thread" aria-label="Contexto local"><span>ALCALÁ DE HENARES</span><i /> <strong>C. CERRAJEROS · 6</strong><i /> <span>CASCO HISTÓRICO</span><b>LA NIÑA · 28801</b></aside>

      <section className="signature-section content-section">
        <Reveal className="signature-photo signature-photo--left"><img src={assets.breakfast} alt="Desayuno de pan con tomate, tortilla, zumo y café" width={1600} height={2000} loading="lazy" decoding="async" /><span className="story-tag">Mañanas<br />con oficio</span></Reveal>
        <Reveal delay={.12} className="signature-copy"><Label chapter="01">El ritmo de la casa</Label><h2>El café abre<br />la puerta.<br /><i>La sobremesa,</i><br />el día.</h2><p>Una carta pensada para recorrer el día entero: barra y tostada por la mañana, raciones en el centro y copas cuando ya no hace falta mirar el reloj.</p><div className="signature-metrics"><div><span>9:30</span><small>abre la barra</small></div><div><span>5</span><small>capítulos de carta</small></div><div><span>+1</span><small>motivo para volver</small></div></div></Reveal>
        <Reveal delay={.2} className="signature-photo signature-photo--right"><img src={assets.cocktail} alt="Cóctel rojo servido en copa en una barra al atardecer" width={1440} height={1920} loading="lazy" decoding="async" /><span className="story-tag story-tag--dark">La última<br />palabra</span></Reveal>
      </section>

      <section id="carta" className="menu-section content-section">
        <Reveal className="menu-heading"><div className="chapter-mark-row"><Label chapter="02">{copy.menu.chapter}</Label><img className="chapter-seal" src={assets.seal} alt="" /></div><h2>{copy.menu.title1}<br /><i>{copy.menu.title2}</i></h2><p>{copy.menu.body}</p></Reveal>
        <div className="menu-layout"><div className="menu-tabs" role="tablist" aria-label="Secciones de carta">{menuSections.map((section) => <button key={section.id} role="tab" aria-selected={activeSection === section.id} className={activeSection === section.id ? "active" : ""} onClick={() => setActiveSection(section.id)}><span>{section.chapter}</span>{translateCategory(section.id, section.title, language)}</button>)}</div>
          <motion.article key={selected.id} className="menu-paper" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .36, ease: [0.23, 1, 0.32, 1] }}><header><span>{language === "en" ? "CHAPTER" : "CAPÍTULO"} {selected.chapter}</span><h3>{translateCategory(selected.id, selected.title, language)}</h3><p>{language === "en" ? "A chapter from the house menu." : selected.intro}</p></header><div className="menu-items">{selected.items.map((item) => <div className="menu-item" key={`${item.name}-${item.price}`}><div><strong>{translateMenuName(item.name, language)}</strong>{item.description && <p>{translateDescription(item.description, language)}</p>}<AllergenIndicator language={language} /></div><span>{item.price}</span></div>)}</div><footer><CircleAlert size={12} /> {copy.menu.alert}</footer></motion.article>
        </div>
        <div className="mobile-menu-accordion"><Accordion type="single" collapsible defaultValue="compartir">{menuSections.map((section) => <AccordionItem value={section.id} key={section.id}><AccordionTrigger className="mobile-menu-trigger"><span>{section.chapter}</span>{translateCategory(section.id, section.title, language)}</AccordionTrigger><AccordionContent><p className="mobile-menu-intro">{language === "en" ? "A chapter from the house menu." : section.intro}</p>{section.items.map((item) => <div className="mobile-menu-item" key={`${item.name}-${item.price}`}><div><strong>{translateMenuName(item.name, language)}</strong>{item.description && <small>{translateDescription(item.description, language)}</small>}<AllergenIndicator language={language} /></div><b>{item.price}</b></div>)}</AccordionContent></AccordionItem>)}</Accordion></div>
        <MenuExplorer language={language} />
        <p className="menu-disclaimer">{copy.menu.disclaimer}</p>
      </section>

      <section className="favourites-section content-section"><Reveal className="favourites-head"><div className="chapter-mark-row"><Label chapter="04">{copy.favourites.chapter}</Label><img className="chapter-seal" src={assets.seal} alt="" /></div><h2>{copy.favourites.title1}<br />{copy.favourites.title2}<br /><i>{copy.favourites.title3}</i></h2></Reveal><div className="favourites-list">{highlights.map(([dish, price], index) => <Reveal key={dish} delay={index * .08} className="favourite-row"><span>0{index + 1}</span><h3>{translateMenuName(dish, language)}</h3><i /><strong>{price}</strong><ArrowUpRight size={19} /></Reveal>)}</div></section>

      <ReviewCarousel />
      <MediaGallery />
      <ReservationPanel language={language} />
      <FaqAccordion language={language} />

      <section id="encuentranos" className="visit-section content-section">
        <div className="visit-map-art" aria-hidden="true"><span>ALCALÁ<br />DE<br />HENARES</span><i /><i /><i /></div>
        <Reveal className="visit-copy"><div className="chapter-mark-row"><Label chapter="08">{copy.visit.chapter}</Label><img className="chapter-seal" src={assets.seal} alt="" /></div><h2>{copy.visit.title1}<br />{language === "en" ? <i>{copy.visit.title2}</i> : <>con <i>historia.</i></>}</h2><p>{copy.visit.body}</p><div className="visit-actions"><a className="reserve-button" href="#reserva">{copy.nav.reserve} <ArrowUpRight size={16} /></a><a className="text-action" href={businessDetails.mapHref} target="_blank" rel="noreferrer"><Compass size={17} /> {copy.visit.directions}</a></div></Reveal>
        <Reveal delay={.12} className="visit-card"><div><MapPin size={20} /><p>{businessDetails.address}</p></div><div><Phone size={19} /><a href={businessDetails.phoneHref}>{businessDetails.phone}</a></div><div className={`open-status ${businessStatus.open ? "open-status--open" : "open-status--closed"}`} aria-live="polite"><span aria-hidden="true" /><p><strong>{businessStatus.open ? (language === "en" ? "Open now" : "Abierto ahora") : (language === "en" ? "Closed now" : "Cerrado ahora")}</strong><small>{language === "en" ? "Calculated from Madrid time" : "Calculado según la hora de Madrid"}</small></p></div><div className="visit-hours"><Clock3 size={19} /><span><strong>{copy.visit.hours}</strong><small>{copy.visit.hoursNote}</small></span></div><div className="hours-list" aria-label={copy.visit.hours}>{businessDetails.hours.map(([day, hours]) => <p className={day === originalDay ? "is-today" : ""} key={day}><strong>{language === "en" ? ({ Lunes: "Mon", Martes: "Tue", Miércoles: "Wed", Jueves: "Thu", Viernes: "Fri", Sábado: "Sat", Domingo: "Sun" }[day] ?? day) : day}{day === originalDay && <b>{language === "en" ? "Today" : "Hoy"}</b>}</strong><span>{hours}</span></p>)}</div><div className="holiday-notice" role="status"><Sparkles size={15} /><p><strong>{businessStatus.special ? (language === "en" ? `Special hours · ${businessStatus.special.label}` : `Horario especial · ${businessStatus.special.label}`) : (language === "en" ? `Today · ${todayLabel}` : `Hoy · ${todayLabel}`)}</strong>{businessStatus.special ? ` ${businessStatus.special.note ?? (language === "en" ? "Confirmed special service hours apply today." : "Hoy se aplican los horarios especiales confirmados.")}` : (language === "en" ? " Confirmed public-holiday hours will appear here when published by the restaurant." : " Los horarios de festivos confirmados aparecerán aquí cuando los publique el restaurante.")}</p></div></Reveal>
      </section>
    </main>

    <nav className="mobile-action-bar" aria-label={language === "en" ? "Quick actions" : "Acciones rápidas"}><a href="#carta"><BookOpen size={18} /><span>{language === "en" ? "See menu" : "Ver carta"}</span></a><a href={businessDetails.mapHref} target="_blank" rel="noreferrer"><Compass size={18} /><span>{language === "en" ? "Directions" : "Cómo llegar"}</span></a><a href="#reserva"><CalendarDays size={18} /><span>{language === "en" ? "Reserve" : "Reservar"}</span></a></nav>

    <footer className="site-footer"><div className="footer-brand"><img src={assets.seal} alt="" /><div><strong>LA NIÑA</strong><em>BAR · TAPAS</em></div></div><p>{copy.footer.slogan1}<br /><i>{copy.footer.slogan2}</i></p><div className="footer-links"><a href={businessDetails.phoneHref}>{copy.footer.call}</a><a href={businessDetails.orderHref} target="_blank" rel="noreferrer">{copy.footer.order}</a><a href={businessDetails.mapHref} target="_blank" rel="noreferrer">{copy.footer.location}</a></div><div className="footer-socials" aria-label={language === "en" ? "Restaurant social media" : "Redes sociales del restaurante"}>{socialProfiles.tiktok.verified && <a href={socialProfiles.tiktok.href} target="_blank" rel="noreferrer" aria-label={socialProfiles.tiktok.label} title={socialProfiles.tiktok.label}><Music2 size={16} /><span>TikTok</span></a>}{socialProfiles.instagram.verified ? <a href={socialProfiles.instagram.href} target="_blank" rel="noreferrer" aria-label={socialProfiles.instagram.label} title={socialProfiles.instagram.label}><Instagram size={16} /><span>Instagram</span></a> : <span className="social-pending" aria-label={socialProfiles.instagram.label} title={socialProfiles.instagram.label}><Instagram size={16} /><span>Instagram</span></span>}</div><small>{copy.footer.note}</small></footer>
  </div>;
}
