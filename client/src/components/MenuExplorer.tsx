/**
 * Cerrajeros, capítulo uno — menu discovery with validation-first allergen handling.
 */
import { useEffect, useMemo, useState } from "react";
import { CircleAlert, Heart, RotateCcw, Search, Send, Share2, SlidersHorizontal } from "lucide-react";
import { allergenLabels, menuSections, type AllergenKey } from "@/data/menu";
import { translateCategory, translateDescription, translateMenuName, type SiteLanguage } from "@/lib/i18n";
import { BrandMark } from "@/components/BrandMark";

const allergenKeys = Object.keys(allergenLabels) as AllergenKey[];
const FAVORITES_KEY = "la-nina-menu-favorites";

export function MenuExplorer({ language }: { language: SiteLanguage }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("todo");
  const [allergen, setAllergen] = useState<"todo" | AllergenKey>("todo");
  const [visibleLimit, setVisibleLimit] = useState(12);
  const [showFavorites, setShowFavorites] = useState(false);
  const [savedAllergen, setSavedAllergen] = useState<"todo" | AllergenKey>("todo");
  const [quickFilter, setQuickFilter] = useState<"todo" | "tapas" | "tostas" | "cocteles" | "sin-alcohol">("todo");
  const [favorites, setFavorites] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? "[]") as string[]; } catch { return []; }
  });
  const allItems = useMemo(() => menuSections.flatMap((section) => section.items.map((item) => ({ ...item, category: section.id, categoryName: section.title, allergens: item.allergens ?? ["pendiente" as AllergenKey] }))), []);
  const availableAllergens = useMemo(() => allergenKeys.filter((key) => allItems.some((item) => item.allergens.includes(key))), [allItems]);
  const english = language === "en";
  const allergenText = (key: AllergenKey) => key === "pendiente" && english ? "Allergen profile pending confirmation" : allergenLabels[key];
  const itemKey = (item: { category: string; name: string }) => `${item.category}::${item.name}`;
  useEffect(() => { localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites)); }, [favorites]);
  const filtered = useMemo(() => allItems.filter((item) => {
    const searchable = `${item.name} ${item.description ?? ""} ${item.categoryName} ${translateMenuName(item.name, language)} ${translateDescription(item.description, language) ?? ""} ${translateCategory(item.category, item.categoryName, language)}`.toLocaleLowerCase(language);
    const quickMatch = quickFilter === "todo" || (quickFilter === "tapas" && item.category === "compartir") || (quickFilter === "tostas" && item.category === "tostas") || (quickFilter === "cocteles" && item.category === "cocteles") || (quickFilter === "sin-alcohol" && `${item.name} ${item.description ?? ""}`.toLocaleLowerCase("es").includes("sin alcohol"));
    return (!showFavorites || favorites.includes(itemKey(item))) && (category === "todo" || item.category === category) && (allergen === "todo" || item.allergens.includes(allergen)) && quickMatch && searchable.includes(query.trim().toLocaleLowerCase("es"));
  }), [allItems, allergen, category, favorites, language, query, quickFilter, showFavorites]);
  const visibleItems = filtered.slice(0, visibleLimit);
  const savedItems = allItems.filter((item) => favorites.includes(itemKey(item)));
  const visibleSavedItems = savedItems.filter((item) => savedAllergen === "todo" || item.allergens.includes(savedAllergen));
  const favoritesMessage = english
    ? `My shortlist for La Niña Bar de Tapas, Alcalá de Henares:

${savedItems.map((item) => `• ${translateMenuName(item.name, language)} — ${item.price}`).join("\n")}

Have a look at the menu before we go.`
    : `Mi lista para La Niña Bar de Tapas, Alcalá de Henares:

${savedItems.map((item) => `• ${translateMenuName(item.name, language)} — ${item.price}`).join("\n")}

¿Le echamos un vistazo a la carta antes de ir?`;
  const shareFavoritesHref = `https://wa.me/?text=${encodeURIComponent(favoritesMessage)}`;
  const reset = () => { setQuery(""); setCategory("todo"); setAllergen("todo"); setQuickFilter("todo"); setShowFavorites(false); setVisibleLimit(12); };
  const toggleFavorite = (item: { category: string; name: string }) => {
    const key = itemKey(item);
    setFavorites((current) => current.includes(key) ? current.filter((value) => value !== key) : [...current, key]);
  };

  return <div className="menu-explorer">
    <div className="menu-explorer-masthead"><BrandMark className="explorer-signet" alt="" /><p><strong>LA NIÑA · {english ? "BAR MENU" : "CARTA DE BARRA"}</strong><span>{english ? "Find your craving by chapter, dish or allergen information." : "Encuentra tu antojo por capítulo, plato o información de alérgenos."}</span></p><i>{english ? "FILE 06" : "EXPEDIENTE 06"}</i></div>
    <div className="quick-menu-filters" aria-label={english ? "Quick menu filters" : "Filtros rápidos de carta"}>{([
      ["todo", english ? "All menu" : "Toda la carta"],
      ["cocteles", english ? "Cocktails & drinks" : "Cócteles & copas"],
      ["tapas", english ? "Tapas to share" : "Tapas / picoteo"],
      ["tostas", english ? "Toasts" : "Tostas"],
      ["sin-alcohol", english ? "No alcohol" : "Sin alcohol"],
    ] as const).map(([key, label]) => <button key={key} type="button" className={quickFilter === key ? "active" : ""} onClick={() => { setQuickFilter(key); setVisibleLimit(12); }}>{label}</button>)}</div>
    <div className="menu-filter-bar">
      <div className="menu-search"><Search size={16} /><input value={query} onChange={(event) => { setQuery(event.target.value); setVisibleLimit(12); }} placeholder={english ? "What are you in the mood for?" : "¿Qué te apetece hoy?"} aria-label={english ? "Search for a dish" : "Buscar un plato"} /></div>
      <div className="filter-select"><SlidersHorizontal size={15} /><label>{english ? "Chapter" : "Capítulo"}<select value={category} onChange={(event) => { setCategory(event.target.value); setVisibleLimit(12); }}><option value="todo">{english ? "Full menu" : "Toda la carta"}</option>{menuSections.map((section) => <option key={section.id} value={section.id}>{translateCategory(section.id, section.title, language)}</option>)}</select></label></div>
      <div className="filter-select filter-select--allergens"><CircleAlert size={15} /><label>{english ? "Allergens" : "Alérgenos"}<select value={allergen} onChange={(event) => { setAllergen(event.target.value as "todo" | AllergenKey); setVisibleLimit(12); }}><option value="todo">{english ? "All statuses" : "Todos los estados"}</option>{availableAllergens.map((key) => <option key={key} value={key}>{allergenText(key)}</option>)}</select></label></div>
      <button className="filter-reset" onClick={reset} aria-label={english ? "Reset filters" : "Restablecer filtros"}><RotateCcw size={15} /> {english ? "Reset" : "Restablecer"}</button>
    </div>
    <div className="menu-filter-summary"><span>{filtered.length} {english ? (filtered.length === 1 ? "dish found" : "dishes found") : (filtered.length === 1 ? "plato encontrado" : "platos encontrados")}</span><button className={`favorites-toggle ${showFavorites ? "active" : ""}`} onClick={() => { setShowFavorites((value) => !value); setVisibleLimit(12); }}><Heart size={14} fill={showFavorites ? "currentColor" : "none"} /> {english ? `Saved (${favorites.length})` : `Guardados (${favorites.length})`}</button><p><CircleAlert size={13} /> {english ? "Specific filters will activate once the kitchen validates the allergen profile." : "Los filtros específicos se activarán automáticamente cuando cocina valide la ficha de alérgenos."}</p></div>
    {favorites.length > 0 && <aside className="saved-dishes" aria-label={english ? "Saved dishes" : "Platos guardados"}><div className="saved-dishes-head"><span>{english ? "YOUR SHORTLIST" : "TU LISTA CORTA"}</span><div className="saved-dishes-actions"><label>{english ? "Check allergen" : "Comprobar alérgeno"}<select value={savedAllergen} onChange={(event) => setSavedAllergen(event.target.value as "todo" | AllergenKey)}><option value="todo">{english ? "All statuses" : "Todos los estados"}</option>{allergenKeys.map((key) => <option key={key} value={key}>{allergenText(key)}</option>)}</select></label><a href={shareFavoritesHref} target="_blank" rel="noreferrer"><Share2 size={13} /> {english ? "Share on WhatsApp" : "Compartir por WhatsApp"}<Send size={12} /></a></div></div><div>{visibleSavedItems.map((item) => <button key={itemKey(item)} onClick={() => toggleFavorite(item)}><Heart size={12} fill="currentColor" /> {translateMenuName(item.name, language)} <small>{item.price}</small></button>)}</div>{visibleSavedItems.length === 0 && <p className="saved-dishes-empty"><CircleAlert size={14} /> {english ? "No saved dish has a confirmed match for that allergen. Ask the team before ordering." : "Ningún plato guardado tiene una coincidencia validada para ese alérgeno. Consulta al equipo antes de pedir."}</p>}</aside>}
    <div className="menu-filter-results" aria-live="polite">{visibleItems.map((item, index) => <article className="filter-dish" key={`${item.category}-${item.name}-${item.price}`}><header><span>{String(index + 1).padStart(2, "0")} · {translateCategory(item.category, item.categoryName, language)}</span><strong>{item.price}</strong><button className={`dish-favorite ${favorites.includes(itemKey(item)) ? "is-saved" : ""}`} onClick={() => toggleFavorite(item)} aria-label={favorites.includes(itemKey(item)) ? (english ? `Remove ${translateMenuName(item.name, language)} from saved dishes` : `Quitar ${translateMenuName(item.name, language)} de guardados`) : (english ? `Save ${translateMenuName(item.name, language)}` : `Guardar ${translateMenuName(item.name, language)}`)}><Heart size={15} fill={favorites.includes(itemKey(item)) ? "currentColor" : "none"} /></button></header><h3>{translateMenuName(item.name, language)}</h3>{item.description && <p>{translateDescription(item.description, language)}</p>}<footer>{item.allergens.map((key) => <span key={key} className={key === "pendiente" ? "allergen-pill allergen-pill--pending" : "allergen-pill"}><CircleAlert size={12} /> {allergenText(key)}</span>)}</footer></article>)}</div>
    {filtered.length > visibleLimit && <button className="menu-load-more" onClick={() => setVisibleLimit((current) => current + 12)}>{english ? "Show 12 more dishes" : "Desplegar 12 platos más"} <span>↓</span></button>}
    {filtered.length === 0 && <div className="menu-empty"><CircleAlert size={20} /><h3>{english ? "It is not on this sheet today." : "Hoy no aparece en este pliego."}</h3><p>{english ? "Try another chapter or return to the full menu." : "Prueba con otro capítulo o vuelve a la carta entera."}</p><button onClick={reset}>{english ? "Return to the menu" : "Volver a la carta"}</button></div>}
  </div>;
}
