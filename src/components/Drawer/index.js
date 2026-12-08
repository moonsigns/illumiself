import { useEffect } from "react";
import FeatherIcon from "feather-icons-react";
import { categories, CategoryArt } from "../../sections/CategoryArt";
import "./drawer.css";

export default function Drawer({ isOpen, onClose, onCategory }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = event => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);
  return <>
    <div className={`drawer-overlay ${isOpen ? "open" : ""}`} onClick={onClose}/>
    <div className={`drawer ${isOpen ? "open" : ""}`} role="dialog" aria-modal={isOpen ? true : undefined} aria-label="Categorias de produtos" aria-hidden={!isOpen}>
      <div className="drawer-header"><div><span className="catalog-eyebrow">ILLUMISELF</span><h2>Produtos</h2><p>Explore nossas categorias</p></div><button type="button" aria-label="Fechar categorias" tabIndex={isOpen ? 0 : -1} onClick={onClose}><FeatherIcon icon="x" size={20}/></button></div>
      <div className="drawer-content">
        {categories.map(([group,label], index) => <button type="button" className="catalog-family" key={group} tabIndex={isOpen ? 0 : -1} onClick={() => onCategory(group)}><CategoryArt index={index} scope="drawer"/><div className="catalog-category-label"><h3>{label}</h3><FeatherIcon icon="chevron-right" size={15}/></div></button>)}
      </div>
    </div>
  </>;
}
