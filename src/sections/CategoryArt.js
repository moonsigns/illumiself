import React from "react";
export const categories = [
  ["Fitas Led", "Fitas LED"], ["Perfil", "Perfis"], ["Fontes", "Fontes"], ["Fios", "Cabos"],
  ["Interruptores", "Interruptores"], ["Tomadas", "Tomadas"], ["Sensores", "Sensores"], ["Plafons", "Plafons"]
];
export function CategoryArt({ index, scope = "catalog" }) {
  const gold = `url(#${scope}-gold-${index})`;
  const metal = `url(#${scope}-metal-${index})`;
  return <svg className="catalog-art" viewBox="0 0 240 128" aria-hidden="true">
    <defs><linearGradient id={`${scope}-gold-${index}`} x2="1" y2="1"><stop stopColor="#fff3bd"/><stop offset="1" stopColor="#c58c23"/></linearGradient><linearGradient id={`${scope}-metal-${index}`} x2="0" y2="1"><stop stopColor="#e3e4e5"/><stop offset="1" stopColor="#666b73"/></linearGradient></defs>
    <ellipse cx="120" cy="112" rx="79" ry="8" fill="#000" opacity=".16"/>
    <g className="catalog-art-object" strokeLinejoin="round">
    {index === 0 && <><ellipse cx="99" cy="65" rx="53" ry="35" fill="#34383e" stroke="#777" strokeWidth="8"/><ellipse cx="99" cy="65" rx="40" ry="25" fill="none" stroke={gold} strokeWidth="12" strokeDasharray="5 4"/><ellipse cx="99" cy="65" rx="22" ry="13" fill="#20242a"/><path d="M139 84 Q177 109 213 68" fill="none" stroke="#b9a16b" strokeWidth="12"/><path d="M139 84 Q177 109 213 68" fill="none" stroke="#fff0a5" strokeWidth="5" strokeDasharray="5 6"/></>}
    {index === 1 && <><path d="M32 87 L183 19 210 33 59 103 Z" fill={metal}/><path d="M32 87 V100 L59 116 210 46 V33 L59 103 Z" fill="#555b63"/><path d="M43 85 L183 23 198 32 58 96 Z" fill={gold}/><path d="M49 86 L190 28" stroke="#fff8d8" strokeWidth="5"/></>}
    {index === 2 && <><rect x="43" y="30" width="145" height="73" rx="7" fill={metal}/>{Array.from({length:10},(_,i)=><path key={i} d={`M${54+i*12} 39 v55`} stroke="#525861" strokeWidth="5"/>)}<rect x="73" y="48" width="84" height="34" rx="3" fill="#e4e0d6"/><path d="M82 58 h38 m-38 8 h56" stroke="#777" strokeWidth="3"/><path d="M188 52 Q220 52 211 87 M188 73 Q205 73 202 104" fill="none" stroke={gold} strokeWidth="4"/></>}
    {index === 3 && <><ellipse cx="107" cy="67" rx="65" ry="35" fill="none" stroke="#383d45" strokeWidth="12"/><ellipse cx="107" cy="67" rx="51" ry="25" fill="none" stroke="#747b85" strokeWidth="9"/><ellipse cx="107" cy="67" rx="37" ry="16" fill="none" stroke="#34383e" strokeWidth="9"/><path d="M151 91 Q186 112 209 64" fill="none" stroke="#454a52" strokeWidth="12"/><path d="M209 64 l7 -17 m-7 17 l15 -10" stroke={gold} strokeWidth="4"/></>}
    {(index === 4 || index === 5) && <><rect x="79" y="15" width="83" height="99" rx="10" fill="#92969b"/><rect x="74" y="10" width="83" height="99" rx="10" fill={metal}/>{index === 4 ? <><rect x="91" y="28" width="49" height="63" rx="5" fill="#f1eee7" stroke="#888"/><path d="M96 60 h39" stroke="#a4a6a8"/><path d="M111 36 h9" stroke="#d9a72f" strokeWidth="3"/></> : <><circle cx="115" cy="59" r="29" fill="#e9e7e1" stroke="#aaa"/><circle cx="104" cy="54" r="4" fill="#34383e"/><circle cx="126" cy="54" r="4" fill="#34383e"/><circle cx="115" cy="69" r="4" fill="#34383e"/></>}</>}
    {index === 6 && <><path d="M53 66 Q53 24 120 24 Q187 24 187 66 V81 Q120 113 53 81 Z" fill={metal}/><ellipse cx="120" cy="78" rx="57" ry="25" fill="#eae9e1" stroke="#a4a7ab"/>{[0,1,2].map(i=><ellipse key={i} cx="120" cy="78" rx={15+i*13} ry={7+i*5} fill="none" stroke="#b7b9bc"/>)}<circle cx="120" cy="78" r="4" fill="#d6a42b"/></>}
    {index === 7 && <><path d="M43 54 Q120 12 197 54 V77 Q120 124 43 77 Z" fill={metal}/><ellipse cx="120" cy="75" rx="77" ry="34" fill="#c6b47e"/><ellipse cx="120" cy="75" rx="69" ry="28" fill="#fff2c1"/><ellipse cx="120" cy="75" rx="56" ry="20" fill="#fff9e7"/></>}
    </g>
  </svg>;
}
