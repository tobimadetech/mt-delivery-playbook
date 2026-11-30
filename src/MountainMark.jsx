import React from 'react';

export default function MountainMark({ large = false, className, ...svgProps }) {
  // Original mountain paths from Made Tech's official Made-Tech-logo.svg.
  return <svg {...svgProps} className={className ?? (large ? 'mountain-artwork' : 'brand-mark')} viewBox="0 4.84 92.299 46.037" aria-hidden="true">
    <path d="M0,50.877L30.767,4.84L61.532,50.877L0,50.877Z" fill="rgb(140,198,65)" fillOpacity="0.6" />
    <path d="M30.767,50.877L61.532,4.84L92.299,50.877L30.767,50.877Z" fill="rgb(64,200,66)" fillOpacity="0.9" />
  </svg>;
}
