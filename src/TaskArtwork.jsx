import React from 'react';
import MountainMark from './MountainMark.jsx';

export default function TaskArtwork({ id }) {
  const illustrations = {
    initiation: <>
      <path d="M75 277H153Q185 277 185 245V224Q185 197 221 197H289Q325 197 325 164V135H449" fill="none" stroke="#68875a" strokeWidth="3" strokeDasharray="5 9" />
      <circle cx="107" cy="277" r="20" fill="#263d2b" />
      <circle cx="255" cy="197" r="28" fill="#8cc641" stroke="#f8faef" strokeWidth="9" />
      <path d="M397 135V64M398 66H452L435 85L452 105H398" fill="#40c842" stroke="#263d2b" strokeWidth="3" strokeLinejoin="round" />
      <path d="M88 128H178M88 143H145M360 254H465M360 269H431" stroke="#a5b59a" strokeWidth="5" />
      <path d="M98 277L105 284L117 269" fill="none" stroke="#bce58a" strokeWidth="3" />
    </>,
    raid: <>
      <rect x="61" y="79" width="438" height="222" rx="8" fill="#fffef5" stroke="#b9c5ad" />
      {[0, 1, 2, 3].map((column) => <g key={column} transform={`translate(${79 + column * 106} 96)`}>
        <rect width="84" height="37" rx="4" fill={column === 0 ? '#263d2b' : '#dfe9d2'} />
        <text x="42" y="25" textAnchor="middle" fill={column === 0 ? '#bde28e' : '#385037'} fontSize="19" fontWeight="700">{'RAID'[column]}</text>
        {[58, 104, 150].map((y, row) => <g key={y}>
          <rect y={y} width="84" height="33" rx="3" fill={row === column % 3 ? '#b6d790' : '#edf0e5'} />
          <path d={`M13 ${y + 13}H64M13 ${y + 22}H48`} stroke="#718269" strokeWidth="3" />
        </g>)}
      </g>)}
    </>,
    assessment: <>
      <rect x="161" y="75" width="230" height="235" rx="7" fill="#c6d6b3" transform="rotate(8 276 192)" />
      <rect x="146" y="65" width="230" height="235" rx="7" fill="#fffef5" stroke="#9eaf90" />
      <rect x="209" y="53" width="103" height="27" rx="6" fill="#263d2b" />
      {[112, 166, 220].map(y => <g key={y}>
        <rect x="175" y={y} width="26" height="26" rx="4" fill="#d9ebbf" />
        <path d={`M181 ${y + 13}L187 ${y + 19}L196 ${y + 7}`} fill="none" stroke="#42663a" strokeWidth="3" />
        <path d={`M218 ${y + 9}H340M218 ${y + 20}H306`} stroke="#a9b69e" strokeWidth="5" />
      </g>)}
      <circle cx="386" cy="246" r="42" fill="#40c842" />
      <path d="M369 246L381 258L404 234" fill="none" stroke="#263d2b" strokeWidth="5" />
    </>,
    findTemplate: <>
      <g transform="rotate(-12 196 189)">
        <rect x="96" y="80" width="160" height="216" rx="6" fill="#bdcfaa" stroke="#889d76" />
        <path d="M120 111H204M120 125H174" stroke="#6b825b" strokeWidth="5" />
      </g>
      <g transform="rotate(10 374 190)">
        <rect x="294" y="77" width="160" height="216" rx="6" fill="#8cc641" stroke="#799951" />
        <path d="M319 110H404M319 124H375" stroke="#446735" strokeWidth="5" />
      </g>
      <rect x="191" y="63" width="178" height="243" rx="6" fill="#fffef5" stroke="#9eaf90" />
      <rect x="212" y="88" width="136" height="55" rx="3" fill="#263d2b" />
      <path d="M213 165H335M213 179H308" stroke="#a8b79c" strokeWidth="5" />
      <rect x="212" y="204" width="61" height="72" rx="3" fill="#e1ead5" />
      <rect x="285" y="204" width="61" height="72" rx="3" fill="#b9da89" />
    </>,
    reporting: <>
      <rect x="66" y="77" width="428" height="226" rx="8" fill="#fffef5" stroke="#a6b69a" />
      <path d="M97 253H465M97 201H465M97 149H465" stroke="#e0e5d7" />
      <path d="M116 254V205H153V254ZM185 254V180H222V254ZM254 254V158H291V254ZM323 254V129H360V254ZM392 254V108H429V254Z" fill="#bddc96" />
      <path d="M116 239L204 205L273 218L342 158L429 119" fill="none" stroke="#2b5934" strokeWidth="5" strokeLinejoin="round" />
      {[ [116, 239], [204, 205], [273, 218], [342, 158], [429, 119] ].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill="#40c842" stroke="#fffef5" strokeWidth="2" />)}
      <path d="M98 104H184M98 117H149" stroke="#9daf90" strokeWidth="4" />
    </>,
    change: <>
      <path d="M103 187H224Q250 187 250 161V126Q250 100 282 100H421M250 166V252Q250 277 282 277H421" fill="none" stroke="#6f8d60" strokeWidth="4" />
      <path d="M408 87L422 100L408 113M408 264L422 277L408 290" fill="none" stroke="#6f8d60" strokeWidth="4" />
      <rect x="74" y="153" width="80" height="69" rx="6" fill="#263d2b" />
      <path d="M96 178H132M96 190H123M96 202H128" stroke="#b9da89" strokeWidth="4" />
      <rect x="303" y="71" width="85" height="58" rx="5" fill="#c0d8a4" />
      <rect x="303" y="248" width="85" height="58" rx="5" fill="#40c842" />
      <circle cx="250" cy="187" r="26" fill="#f9faf3" stroke="#7f9a6e" strokeWidth="2" />
      <path d="M239 187H261M250 176V198" stroke="#3b6238" strokeWidth="3" />
    </>,
    capabilityPhases: <>
      <rect x="65" y="79" width="430" height="221" rx="7" fill="#fffef5" stroke="#adbd9f" />
      {[0, 1, 2, 3, 4, 5].map(column => <g key={column}>
        <circle cx={139 + column * 61} cy="112" r="8" fill={column === 2 ? '#40c842' : '#b5c7a6'} />
        <path d={`M${139 + column * 61} 137V280`} stroke="#e0e7d8" />
      </g>)}
      {[157, 208, 259].map((y, row) => <g key={y}>
        <circle cx="91" cy={y} r="9" fill="#68875a" />
        <path d={`M${126 + row * 61} ${y}H${339 + row * 61}`} stroke={row === 1 ? '#40c842' : '#b9da89'} strokeWidth="18" strokeLinecap="round" />
      </g>)}
    </>,
    contribute: <>
      <rect x="170" y="72" width="200" height="235" rx="6" fill="#c2d5ae" transform="rotate(-8 270 190)" />
      <path d="M190 61H326L373 108V291Q373 301 363 301H200Q190 301 190 291Z" fill="#fffef5" stroke="#9db18d" />
      <path d="M326 61V108H373" fill="#e0ecd2" stroke="#9db18d" />
      <path d="M218 143H343M218 159H315M218 187H332M218 203H301M218 231H279" stroke="#a7b99a" strokeWidth="5" />
      <circle cx="370" cy="254" r="47" fill="#40c842" />
      <path d="M349 254H391M370 233V275" stroke="#263d2b" strokeWidth="5" strokeLinecap="round" />
    </>,
  };

  if (!illustrations[id]) throw new Error(`Missing task artwork: ${id}`);

  return <svg className="task-artwork" viewBox="0 0 560 360" fill="none" aria-hidden="true">
    <rect width="560" height="360" rx="7" fill="var(--artwork-background, #e6ecdc)" />
    <path d="M0 43H560" stroke="#647a4a" strokeOpacity=".2" />
    <MountainMark className="task-artwork-brand" x="22" y="14" width="28" height="14" />
    <text x="61" y="25" fill="#53634a" fontFamily="Arial, sans-serif" fontSize="8" letterSpacing="1.5">MADE TECH / CLIENT DELIVERY</text>
    <circle cx="526" cy="22" r="4" fill="#829573" />
    {illustrations[id]}
  </svg>;
}
