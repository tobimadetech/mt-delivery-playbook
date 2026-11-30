import React, { useEffect, useRef } from 'react';
import MountainMark from './MountainMark.jsx';

export function shouldPlayIntro() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function WelcomeIntro({ onComplete }) {
  const skipRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    skipRef.current?.focus({ preventScroll: true });
    const timer = window.setTimeout(onComplete, 5000);
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    function handleMotionChange(event) {
      if (event.matches) onComplete();
    }
    motionPreference.addEventListener('change', handleMotionChange);
    if (motionPreference.matches) onComplete();

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      motionPreference.removeEventListener('change', handleMotionChange);
    };
  }, [onComplete]);

  return <section className="welcome-intro" role="dialog" aria-modal="true" aria-labelledby="intro-heading"
    onKeyDown={event => { if (event.key === 'Escape') onComplete(); }}>
    <svg className="intro-room" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="intro-back-wall" x2="0" y2="1">
          <stop stopColor="#f3f2eb" /><stop offset="1" stopColor="#e0e2d5" />
        </linearGradient>
        <linearGradient id="intro-left-wall">
          <stop stopColor="#d0d5c6" /><stop offset="1" stopColor="#eeeee5" />
        </linearGradient>
        <linearGradient id="intro-right-wall">
          <stop stopColor="#e6e8dd" /><stop offset="1" stopColor="#cbd2bf" />
        </linearGradient>
        <linearGradient id="intro-floor" x2="0" y2="1">
          <stop stopColor="#cbd0bd" /><stop offset="1" stopColor="#f4f3eb" />
        </linearGradient>
        <radialGradient id="intro-portal-light">
          <stop stopColor="#fffef0" stopOpacity=".9" /><stop offset="1" stopColor="#fffef0" stopOpacity="0" />
        </radialGradient>
        <clipPath id="intro-left-leaf"><path d="M680 270H800V690H680Z" /></clipPath>
        <clipPath id="intro-right-leaf"><path d="M800 270H920V690H800Z" /></clipPath>
      </defs>
      <path d="M0 0H1600L1200 180H400Z" fill="#f7f6ef" />
      <path d="M400 180H1200V730H400Z" fill="url(#intro-back-wall)" />
      <path d="M0 0L400 180V730L0 1000Z" fill="url(#intro-left-wall)" />
      <path d="M1200 180L1600 0V1000L1200 730Z" fill="url(#intro-right-wall)" />
      <path d="M0 1000L400 730H1200L1600 1000Z" fill="url(#intro-floor)" />
      <g fill="none" stroke="#b8c0ab" strokeWidth="1" opacity=".6">
        <path d="M400 180V730H1200V180M0 1000L400 730M1600 1000L1200 730" />
        <path d="M240 1000L560 730M620 1000L720 730M980 1000L880 730M1360 1000L1040 730M140 905H1460M290 805H1310" />
      </g>
      <g fill="#fffdf3">
        <path d="M100 48L370 170L365 180L95 62Z" />
        <path d="M1230 170L1500 48L1505 62L1235 180Z" />
        <path d="M548 217H650V222H548ZM950 217H1052V222H950Z" />
      </g>

      <g transform="matrix(.88 .24 0 1 25 160)">
        <path d="M30 50H310V365H30Z" fill="#879077" opacity=".2" transform="translate(6 9)" />
        <path d="M30 50H310V365H30Z" fill="#f9f8ef" stroke="#8f9b80" strokeWidth="3" />
        <path d="M48 68H292V347H48Z" fill="#263d2b" />
        <circle cx="170" cy="176" r="72" fill="#8cc641" />
        <path d="M93 275L170 132L247 275Z" fill="#40c842" />
        <path d="M123 275L201 132L278 275Z" fill="#b9da81" fillOpacity=".65" />
        <text x="50" y="400" fill="#485340" fontFamily="Arial, sans-serif" fontSize="12" letterSpacing="3">01 / DISCOVER</text>
      </g>
      <g transform="matrix(.6 .16 0 1 278 240)">
        <path d="M35 55H175V285H35Z" fill="#f9f8ef" stroke="#9ca58f" strokeWidth="3" />
        <path d="M48 68H162V272H48Z" fill="#c6d9ac" />
        <path d="M67 231V112H92V231ZM106 231V151H131V231Z" fill="#476344" />
        <text x="35" y="316" fill="#485340" fontFamily="Arial, sans-serif" fontSize="13">PRACTICE</text>
      </g>
      <g transform="matrix(.88 -.24 0 1 1240 250)">
        <path d="M30 50H310V365H30Z" fill="#879077" opacity=".2" transform="translate(6 9)" />
        <path d="M30 50H310V365H30Z" fill="#f9f8ef" stroke="#8f9b80" strokeWidth="3" />
        <path d="M48 68H292V347H48Z" fill="#c6d9ac" />
        <g fill="none" stroke="#42623d" strokeWidth="18">
          <circle cx="128" cy="167" r="45" /><circle cx="215" cy="235" r="45" />
          <path d="M93 283L249 120" stroke="#40c842" strokeWidth="24" />
        </g>
        <text x="50" y="400" fill="#485340" fontFamily="Arial, sans-serif" fontSize="12" letterSpacing="3">03 / GROW</text>
      </g>
      <g transform="matrix(.6 -.16 0 1 1215 290)">
        <path d="M-170 55H-30V285H-170Z" fill="#f9f8ef" stroke="#9ca58f" strokeWidth="3" />
        <path d="M-157 68H-43V272H-157Z" fill="#3c5440" />
        <path d="M-140 237L-68 100M-140 165L-68 237" stroke="#8cc641" strokeWidth="22" />
        <text x="-170" y="316" fill="#485340" fontFamily="Arial, sans-serif" fontSize="13">PROGRESS</text>
      </g>

      <text x="800" y="229" textAnchor="middle" fill="#4a5740" fontFamily="Arial, sans-serif" fontSize="12" letterSpacing="5">CLIENT DELIVERY</text>
      <path d="M661 252H939V707H661Z" fill="#a2ad91" />
      <path d="M661 707H939L959 730H641Z" fill="#b5bea5" />
      <path d="M671 262H929V697H671Z" fill="#304532" />
      <path d="M680 270H920V690H680Z" fill="#fffef7" />
      <ellipse className="intro-door-glow" cx="800" cy="744" rx="300" ry="100" fill="url(#intro-portal-light)" />
      <path d="M680 690H920L1030 880H570Z" fill="#fffde8" opacity=".28" />
      <g className="intro-door-left">
        <path d="M680 270H800V690H680Z" fill="#b9da89" />
        <g clipPath="url(#intro-left-leaf)"><MountainMark className="intro-door-mark" x="700" y="390" width="200" height="100" /></g>
        <path d="M788 590V625" stroke="#263d2b" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g className="intro-door-right">
        <path d="M800 270H920V690H800Z" fill="#8cc641" />
        <g clipPath="url(#intro-right-leaf)"><MountainMark className="intro-door-mark" x="700" y="390" width="200" height="100" /></g>
        <path d="M812 590V625" stroke="#263d2b" strokeWidth="5" strokeLinecap="round" />
      </g>
      <path d="M800 270V690" stroke="#506b38" strokeWidth="1" className="intro-door-seam" />
      <g className="intro-walker">
        <ellipse cx="0" cy="0" rx="23" ry="5" fill="#273826" opacity=".18" />
        <g className="intro-person">
          <g className="intro-leg intro-leg-back"><path d="M-2-53L-13-28L-9-5" fill="none" stroke="#27362d" strokeWidth="12" strokeLinecap="round" /><path d="M-10-4H3" stroke="#1b241e" strokeWidth="7" strokeLinecap="round" /></g>
          <path className="intro-arm intro-arm-back" d="M-1-96L-11-71L-4-55" fill="none" stroke="#916947" strokeWidth="9" strokeLinecap="round" />
          <path d="M-8-109L10-109L13-89H-9Z" fill="#ad815c" />
          <circle cx="2" cy="-123" r="14" fill="#ad815c" />
          <path d="M-12-123Q-13-145 5-140Q18-139 17-124L7-127L-5-123V-115L-12-117Z" fill="#26352c" />
          <path d="M-12-101Q2-108 15-97L12-54H-13Z" fill="#f6f3df" />
          <path className="intro-leg intro-leg-front" d="M2-53L13-28L9-5" fill="none" stroke="#354d3c" strokeWidth="12" strokeLinecap="round" />
          <path className="intro-arm intro-arm-front" d="M7-96L17-75L9-58" fill="none" stroke="#ad815c" strokeWidth="10" strokeLinecap="round" />
          <path d="M-12-94L-21-66" stroke="#57784a" strokeWidth="15" strokeLinecap="round" />
          <path d="M-11-100L-6-75" stroke="#36513a" strokeWidth="3" />
        </g>
      </g>
    </svg>

    <div className="intro-topline">
      <div className="intro-brand"><MountainMark /><span>Made Tech</span></div>
      <button ref={skipRef} className="intro-skip" type="button" onClick={onComplete}>Skip intro <span aria-hidden="true">↗</span></button>
    </div>

    <div className="intro-caption" aria-hidden="true">
      <p>A shared path to better delivery</p>
      <span>Good work.<br />Starts together.</span>
    </div>
    <div className="intro-welcome">
      <p>Welcome to Made Tech</p>
      <h2 id="intro-heading">Client Delivery <span>Playbook.</span></h2>
    </div>
    <div className="intro-bottomline" aria-hidden="true"><span>People. Practice. Progress.</span><span>Step inside the playbook <span>→</span></span></div>
  </section>;
}
