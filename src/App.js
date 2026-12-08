import { useState, useEffect } from "react";
import { useCatalogCart, CartDrawer } from "./sections/CatalogCart";
import Catalog, { MaterialPhoto } from "./sections/Catalog";
import Hero from "./sections/Hero";
import Benefits from "./sections/Benefits";
import Products from "./sections/Products";
import Testimonials from "./sections/Testimonials";
import CTA from "./sections/CTA";
import Footer from "./sections/Footer";
import Drawer from "./components/Drawer";

import logo from "./img/LOGO ILLUMISELF.png";
import productsImg from "./img/product_pictures.png";

import FeatherIcon from "feather-icons-react";
import "./style.css";
import "./theme.css";

const THEME_KEY = "illumiself-theme";
const readTheme = () => {
  try { return window.localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark"; }
  catch { return "dark"; }
};

const readLocation = () => window.location.pathname + window.location.search;
const isCatalogPath = (location) => new URL(location, window.location.origin).searchParams.get("page") === "catalogo";
const getHomePath = (pathname) => {
  const base = pathname.split("?")[0].replace(/\/catalogo\/?$/, "/");
  return base.endsWith("/") ? base : `${base}/`;
};

function App() {
  const cartStore = useCatalogCart();
  const [theme, setTheme] = useState(readTheme);
  const [themeChanging, setThemeChanging] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { window.localStorage.setItem(THEME_KEY, theme); } catch { /* storage unavailable */ }
  }, [theme]);

  useEffect(() => {
    if (!themeChanging) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => {
      setTheme(previous => previous === "dark" ? "light" : "dark");
      setThemeChanging(false);
    }, reduced ? 0 : 420);
    return () => window.clearTimeout(timer);
  }, [themeChanging]);

  const [pathname, setPathname] = useState(readLocation);
  const [catalogSelection, setCatalogSelection] = useState(null);
  const isCatalog = isCatalogPath(pathname);
  const homeHref = getHomePath(pathname);
  const catalogHref = `${homeHref}?page=catalogo`;

  useEffect(() => {
    const onPopState = () => setPathname(readLocation());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = (event, href) => {
    if (event && (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
    if (event) event.preventDefault();
    if (readLocation() !== href || window.location.hash) {
      window.history.pushState(null, "", href);
      setPathname(readLocation());
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const openCategory = group => {
    setCatalogSelection({ group });
    setIsDrawerOpen(false);
    navigate(null, catalogHref);
  };

  const goToSection = (id) => {
    if (isCatalog) {
      window.history.pushState(null, "", `${homeHref}#${id}`);
      setPathname(homeHref);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (!isCatalog && window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isCatalog]);

  const [modalType, setModalType] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const closeModal = () => setModalType(null);

  // lock scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? "hidden" : "auto";
  }, [isDrawerOpen]);

  const modalContent = {
    products: (
      <>
        <h2 style={{ fontSize: "34px", marginBottom: "30px" }}>Products</h2>
        <img
          src={productsImg}
          alt="Produtos"
          style={{ width: "100%", borderRadius: "10px" }}
        />
      </>
    ),
    contact: (
      <>
        <h2>Contato</h2>
        <p>📧 illumiself@gmail.com</p>
        <p>📞 (51) 99860-3836</p>
        <p>📍 Av. Assis Brasil 7341</p>
      </>
    ),
    terms: (
      <>
        <h2>Termos e Condições</h2>
        <br /><br />
        <p>
          Ao utilizar os produtos da Illumiself, o cliente concorda com as condições descritas abaixo:
        </p>
        <br />
        <p>
          Todos os produtos possuem garantia contra defeitos de fabricação, conforme as normas vigentes.
        </p>
        <br />
        <p>
          Os prazos de entrega podem variar de acordo com a disponibilidade dos itens e região de envio.
        </p>
        <br />
        <p>
          Recomendamos que a instalação dos produtos seja realizada por um profissional qualificado.
        </p>
        <br />
        <p>
          A Illumiself não se responsabiliza por danos causados por instalação inadequada.
        </p>
      </>
    )
  };

  return (
    <div id="top">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-inner">

          {/* LEFT SIDE (☰ + LOGO together) */}
          <div className="nav-left">

            {/* LOGO */}
            <div
              className="logo"
              style={{ cursor: "pointer" }}
              onClick={() =>
                isCatalog ? navigate(null, homeHref) : document.getElementById("top").scrollIntoView({ behavior: "smooth" })
              }
            >
              <img src={logo} alt="Illumiself" className="nav-logo" />
            </div>

          </div>

          {/* RIGHT SIDE LINKS */}
          <div className="nav-actions">
          <div className="nav-links">

            <a
              href={catalogHref}
              onClick={(event) => navigate(event, catalogHref)}
              aria-current={isCatalog ? "page" : undefined}
            >
              <FeatherIcon icon="grid" size={17}/> Catálogo
            </a>

            <a
              onClick={() =>
                goToSection("testimonials")
              }
            >
              <FeatherIcon icon="message-circle" size={17}/> Depoimentos
            </a>

            <a
              onClick={() =>
                goToSection("contact")
              }
            >
              <FeatherIcon icon="phone" size={17}/> Contato
            </a>

          </div>
          <button type="button" className="theme-toggle category-menu-toggle" aria-label="Abrir categorias" aria-expanded={isDrawerOpen} onClick={() => setIsDrawerOpen(true)}><FeatherIcon icon="menu" size={22}/></button>
          <button type="button" className="theme-toggle cart-header" aria-label="Abrir carrinho" title="Abrir carrinho" onClick={()=>cartStore.setOpen(true)}><FeatherIcon icon="shopping-cart"/>{cartStore.cart.items.length>0&&<span className="cart-count">{cartStore.cart.items.length}</span>}</button>
          <button type="button" className={`theme-toggle${themeChanging ? " is-changing" : ""}`}
            aria-label={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
            title={theme === "dark" ? "Modo claro" : "Modo escuro"}
            disabled={themeChanging} aria-busy={themeChanging}
            onClick={() => setThemeChanging(true)}>
            <FeatherIcon icon={theme === "dark" ? "sun" : "moon"} />
          </button>
          </div>

        </div>
      </nav>

      {isCatalog ? (
        <Catalog store={cartStore} selection={catalogSelection} homeHref={homeHref} onHome={(event) => navigate(event, homeHref)} />
      ) : (
        <>
      <Hero />

      <section id="benefits" className="section">
        <Benefits />
      </section>

      <section id="products" className="section section-alt">
        <Products onCategory={openCategory} />
      </section>

      <section id="testimonials" className="section">
        <Testimonials />
      </section>

      <section id="contact" className="section section-alt">
        <CTA />
      </section>

      {/* PORTAL */}
      <section id="portal" className="portal-section">
        <div className="portal-content">
          <h1 className="portal-title">Portal Illumiself</h1>
          <a className="portal-btn" href="https://moonsigns.github.io/illumiself-app">Acessar Illumiself Portal <FeatherIcon icon="external-link" size={18}/></a>
          <div className="portal-contact">
            <p>📧 illumiself@gmail.com</p>
            <p>📞 (51) 99860-3836</p>
          </div>
        </div>
      </section>

        </>
      )}

      {/* MODAL */}
      {modalType && (
        <div className="modal" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="modal-close" onClick={closeModal}>✕</span>
            {modalContent[modalType]}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <Footer openModal={setModalType} />

      <CartDrawer store={cartStore} Photo={MaterialPhoto} isCatalog={isCatalog} onCatalog={()=>navigate(null, catalogHref)}/>

      {/* SCROLL TOP */}
      <div
        className="scroll-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <FeatherIcon icon="arrow-up" />
      </div>

      {/* ✅ DRAWER (LEFT MENU) */}
      <Drawer
        isOpen={isDrawerOpen}
        onCategory={openCategory}
        onClose={() => setIsDrawerOpen(false)}
      />

    </div>
  );
}

export default App;