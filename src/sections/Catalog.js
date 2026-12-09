import { useEffect, useState, useRef } from "react";
import FeatherIcon from "feather-icons-react";
import "./catalog.css";
import { categories, CategoryArt } from "./CategoryArt";
import {MaterialActions} from "./CatalogCart";

const API = (window.location.hostname === "localhost" ? "http://localhost:5001/v1" : (process.env.REACT_APP_BASE_URL || "https://illumiself-backend-1984b8bd07d5.herokuapp.com/v1")).replace(/\/+$/, "").replace(/\/le3ed-quote-system$/i, "") + "/le3ed-quote-system";
export function MaterialPhoto({ item }) {
  const [status, setStatus] = useState(item.image ? "loading" : "missing");
  return <div className="catalog-photo">
    {status === "loading" && <span className="catalog-shimmer" aria-label="Carregando foto" />}
    {status === "missing" ? <FeatherIcon icon="image" size={36} /> : <img src={API + item.image} alt={item.name} loading="lazy" decoding="async" onLoad={() => setStatus("ready")} onError={() => setStatus("missing")} className={status === "ready" ? "is-ready" : ""} />}
  </div>;
}
export default function Catalog({ homeHref, onHome, selection, store }) {
  const moreRef = useRef(null);
  const controlsRef = useRef(null);
  const [items, setItems] = useState([]);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [group, setGroup] = useState(selection?.group || categories[0][0]);
  const [search, setSearch] = useState("");
  const [term, setTerm] = useState("");
  const [cursor, setCursor] = useState(null);
  const [pageAfter, setPageAfter] = useState(null);
  const requestRef = useRef(null);
  const draftTerm = search.trim();
  const canSearch = draftTerm.length > 2 && draftTerm !== term;
  const selectGroup = value => {
    if (requestRef.current) requestRef.current.abort();
    setItems([]); setCursor(null); setPageAfter(null); setBusy(true); setError(false);
    setSearch(""); setTerm(""); setGroup(value); setRetry(n => n + 1);
    if (controlsRef.current) {
      const navbarBottom = document.querySelector(".navbar")?.getBoundingClientRect().bottom || 0;
      const top = controlsRef.current.getBoundingClientRect().top + window.scrollY - navbarBottom - 12;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion ? "instant" : "smooth" });
    }
  };
  useEffect(() => {
    if (!selection) return;
    setGroup(selection.group || categories[0][0]); setSearch(""); setTerm(""); setPageAfter(null);
    setItems([]); setCursor(null); setRetry(n => n + 1);
    const frame = window.requestAnimationFrame(() => {
      const controls = controlsRef.current;
      if (!controls) return;
      controls.focus({ preventScroll: true });
      const offset = document.querySelector(".navbar")?.getBoundingClientRect().bottom || 0;
      window.scrollTo({ top: Math.max(0, controls.getBoundingClientRect().top + window.scrollY - offset - 12), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [selection]);
  useEffect(() => {
    const controller = new AbortController();
    requestRef.current = controller;
    setBusy(true); setError(false);
    if (!pageAfter) { setItems([]); setCursor(null); }
    async function load() {
      try {
        const params = new URLSearchParams();
        if (term) params.set("q", term);
        else if (group) params.set("group", group);
        if (pageAfter) params.set("after", pageAfter);
        const response = await fetch(API + "/public/catalog/materials?" + params.toString(), { signal: controller.signal });
        if (!response.ok) throw new Error("Catalog unavailable");
        const page = await response.json();
        if (controller.signal.aborted) return;
        const visibleItems = page.items.filter(item => !["frete", "pre\u00e7o", "entrega"].includes(String(item?.name ?? "").trim().toLowerCase()));
        setItems(previous => pageAfter ? [...previous, ...visibleItems] : visibleItems);
        setCursor(page.nextCursor || null);
      } catch (err) { if (!controller.signal.aborted) setError(true); }
      finally { if (!controller.signal.aborted) setBusy(false); }
    }
    load();
    return () => controller.abort();
  }, [retry, group, term, pageAfter]);
  useEffect(() => {
    if (!cursor || busy || error || !moreRef.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(entries => { if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); setBusy(true); setPageAfter(cursor); } });
    observer.observe(moreRef.current);
    return () => observer.disconnect();
  }, [cursor, busy, error]);
  const applySearch = value => {
    if (value === term) return;
    if (requestRef.current) requestRef.current.abort();
    setTerm(value); setPageAfter(null); setCursor(null); setItems([]); setBusy(true); setError(false);
  };
  const submitSearch = event => {
    event.preventDefault();
    if (canSearch) applySearch(draftTerm);
  };
  const clearSearch = () => {
    setSearch("");
    applySearch("");
  };

  return (
    <main className="catalog-page">
      <a className="catalog-back" href={homeHref} onClick={onHome}>
        <FeatherIcon icon="arrow-left" size={17} /> Voltar ao início
      </a>
      <header className="catalog-hero">
        <span className="catalog-eyebrow">ILLUMISELF / CATÁLOGO</span>
        <h1>Ilumine suas <span>ideias.</span></h1>
        <p>Encontre a iluminação ideal para transformar cada ambiente.</p>
      </header>
      <section className="catalog-families" aria-labelledby="catalog-families-title">
        <span className="catalog-eyebrow">EXPLORE NOSSA LINHA</span>
        <h2 id="catalog-families-title">Categorias</h2>
        <div className="catalog-grid">
          {categories.map(([value, name], index) => (
            <button type="button" aria-pressed={!term && group === value} onClick={() => selectGroup(value)} className="catalog-family" key={value} style={{ animationDelay: `${index * 45}ms` }}>
              <CategoryArt index={index}/><div className="catalog-category-label"><h3>{name}</h3><FeatherIcon icon="arrow-right" size={17}/></div>
            </button>
          ))}
        </div>
        <div className="catalog-controls" ref={controlsRef} tabIndex={-1}>
          <button type="button" className="catalog-all" aria-pressed={!term && !group} onClick={() => selectGroup(null)}><FeatherIcon icon="grid" size={18}/> Ver todos</button>
          <form className="catalog-search" onSubmit={submitSearch}><FeatherIcon icon="search" size={20}/><input aria-label="Buscar em todo o catálogo" placeholder="Buscar em todo o catálogo..." maxLength={120} value={search} onChange={event => setSearch(event.target.value)} />{canSearch ? <button type="submit" aria-label="Buscar"><FeatherIcon icon="search" size={16}/></button> : term && <button type="button" aria-label="Limpar pesquisa" onClick={clearSearch}><FeatherIcon icon="x" size={16}/></button>}</form>
        </div>
        <section className="catalog-products"><h2>{term ? "Resultados da pesquisa" : group ? categories.find(entry => entry[0] === group)?.[1] : "Todos os materiais"}</h2><div className="catalog-product-grid">{items.map(item => <article className="catalog-product" key={item.id}><MaterialPhoto key={item.image || item.id} item={item}/><div className="catalog-product-body">{item.code && <span className="catalog-code">{item.code}</span>}<h3>{item.name}</h3><p>{item.description}</p><MaterialActions item={item} store={store}/></div></article>)}</div></section>
        {cursor && !busy && !error && <div className="catalog-more" ref={moreRef}><button type="button" className="catalog-all" onClick={() => { setBusy(true); setPageAfter(cursor); }}>Carregar mais <FeatherIcon icon="chevron-down" size={18}/></button></div>}
        {busy && <div className="catalog-notice" role="status"><span className="catalog-spinner"/> <p>Carregando materiais...</p></div>}
        {error && <div className="catalog-notice" role="alert"><p>Não foi possível carregar todos os materiais.</p><button type="button" onClick={() => setRetry(value => value + 1)}>Tentar novamente</button></div>}
        {!busy && !error && items.length === 0 && <div className="catalog-notice"><p>Nenhum material disponível nesta seleção.</p></div>}
      </section>
    </main>
  );
}
