import art0 from "../img/categories/home-0.svg";
import art1 from "../img/categories/home-1.svg";
import art2 from "../img/categories/home-2.svg";
import art3 from "../img/categories/home-3.svg";
import art4 from "../img/categories/home-4.svg";
import art5 from "../img/categories/home-5.svg";
import art6 from "../img/categories/home-6.svg";
import art7 from "../img/categories/home-7.svg";
import FeatherIcon from "feather-icons-react";
import { categories } from "./CategoryArt";


const artwork = [art0, art1, art2, art3, art4, art5, art6, art7];

export default function Products({ onCategory }) {
  return <div className="products home-products">
    <span className="catalog-eyebrow">EXPLORE NOSSA LINHA</span>
    <h2>Produtos</h2>
    <div className="catalog-grid home-category-grid">
      {categories.map(([group, label], index) => <button type="button" key={group} className="catalog-family" onClick={() => onCategory(group)} style={{ animationDelay: `${index * 45}ms` }}>
        <div className="home-category-art"><img src={artwork[index]} alt="" loading="lazy" decoding="async" width="320" height="240"/></div>
        <div className="catalog-category-label"><h3>{label}</h3><FeatherIcon icon="arrow-right" size={17}/></div>
      </button>)}
    </div>
  </div>;
}
