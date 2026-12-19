import type { ReactNode } from 'react';
import type { Theme } from '@/lib/config';

type FloaterList = readonly [ReactNode, ReactNode, ReactNode, ReactNode, ReactNode, ReactNode];

function ghibliFloaters(primary: string, secondary: string, glow: string): FloaterList {
  return [
    <svg key="moon" viewBox="0 0 36 36" fill="none">
      <path d="M23 7a11 11 0 1 0 6 19.2A9.5 9.5 0 0 1 23 7Z" fill={primary} stroke={glow} strokeWidth="1.4" />
      <circle cx="25" cy="11" r="1.4" fill={glow} />
    </svg>,
    <svg key="star" viewBox="0 0 36 36" fill="none">
      <path d="M18 4l3.2 10.8L32 18l-10.8 3.2L18 32l-3.2-10.8L4 18l10.8-3.2Z" fill={glow} stroke={primary} strokeWidth="1.3" />
    </svg>,
    <svg key="petal" viewBox="0 0 36 36" fill="none">
      <path d="M18 6c7 3 11 10 9 18-7 2-15-2-17-10 3-3 5-5 8-8Z" fill={secondary} opacity=".92" />
      <path d="M14 14c3 4 6 7 10 9" stroke={glow} strokeWidth="1.3" strokeLinecap="round" />
    </svg>,
    <svg key="cloud" viewBox="0 0 36 36" fill="none">
      <path d="M9 24h18a5 5 0 0 0 .6-9.96A6.5 6.5 0 0 0 15 12a5.5 5.5 0 0 0-5.4 4.5A4 4 0 0 0 9 24Z" fill={primary} opacity=".88" />
    </svg>,
    <svg key="orb" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="9" fill={secondary} opacity=".28" />
      <circle cx="18" cy="18" r="4.5" fill={glow} />
    </svg>,
    <svg key="spark" viewBox="0 0 36 36" fill="none">
      <path d="M18 8c4 4.5 9 4.5 9 10s-4 9-9 9-9-3.5-9-9 5-5.5 9-10Z" fill={primary} opacity=".85" />
      <circle cx="18" cy="19" r="2.2" fill={glow} />
    </svg>,
  ];
}

const floatersByTheme: Record<Theme, FloaterList> = {
  dusk: ghibliFloaters('#f4d2d8', '#e6b2c6', '#fff2df'),
  midnight: ghibliFloaters('#b8c3ff', '#8ea0f0', '#eef2ff'),
  forest: ghibliFloaters('#b7e3c4', '#86c59c', '#f4f9e8'),
  terminal: [
    <svg key="prompt" viewBox="0 0 36 36" fill="none">
      <rect x="3" y="6" width="30" height="24" rx="5" fill="#0c171aee" stroke="#4ef29b" strokeWidth="1.8" />
      <path d="M10 14l5 4-5 4M17 22h8" stroke="#4ef29b" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>,
    <svg key="brackets" viewBox="0 0 36 36" fill="none">
      <rect x="4" y="6" width="28" height="24" rx="5" fill="#0b1a1fee" stroke="#3be8ff" strokeWidth="1.8" />
      <path d="M14 12h-3v12h3M22 12h3v12h-3" stroke="#3be8ff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>,
    <svg key="bin" viewBox="0 0 36 36" fill="none">
      <rect x="4" y="8" width="28" height="20" rx="4" fill="#0b1a1aee" stroke="#4ef29b" strokeWidth="1.6" />
      <text x="18" y="21.5" textAnchor="middle" fill="#4ef29b" fontFamily="monospace" fontSize="10.5" fontWeight="700">01</text>
    </svg>,
    <svg key="braces" viewBox="0 0 36 36" fill="none">
      <rect x="4" y="6" width="28" height="24" rx="5" fill="#0c171aee" stroke="#f7b955" strokeWidth="1.7" />
      <text x="18" y="21.5" textAnchor="middle" fill="#f7b955" fontFamily="monospace" fontSize="11.5" fontWeight="700">{'{;}'}</text>
    </svg>,
    <svg key="cursor" viewBox="0 0 36 36" fill="none">
      <rect x="11" y="7" width="14" height="22" rx="2" fill="#4ef29b" opacity=".9" />
      <rect x="14" y="10" width="8" height="16" rx="1" fill="#091518" opacity=".35" />
    </svg>,
    <svg key="hash" viewBox="0 0 36 36" fill="none">
      <rect x="5" y="7" width="26" height="22" rx="4" fill="#0c171aee" stroke="#3be8ff" strokeWidth="1.7" />
      <path d="M14 12l-2 12M23 12l-2 12M10 16h16M9 21h16" stroke="#3be8ff" strokeWidth="1.8" strokeLinecap="round" />
    </svg>,
  ],
  cyber: [
    <svg key="nsakura" viewBox="0 0 36 36" fill="none">
      <path d="M18 5c3 4 4 8 0 11-4-3-3-7 0-11Zm11 8c-4 3-8 4-11 0 3-4 7-3 11 0Zm-4 14c-4-3-7-7-3-11 4 2 5 6 3 11Zm-14 0c-2-5-1-9 3-11 4 4 1 8-3 11Zm-4-14c4-3 8-4 11 0-3 4-7 3-11 0Z" fill="#ff5cc8" stroke="#ffd2f2" strokeWidth="1.1" />
      <circle cx="18" cy="18" r="2.3" fill="#4ef6ff" />
    </svg>,
    <svg key="node" viewBox="0 0 36 36" fill="none">
      <path d="M8 18h6l3-6 4 12 3-6h4" stroke="#4ef6ff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="8" cy="18" r="2.5" fill="#4ef6ff" />
      <circle cx="28" cy="18" r="2.5" fill="#ff5cc8" />
    </svg>,
    <svg key="hex" viewBox="0 0 36 36" fill="none">
      <polygon points="18,4 30,11 30,25 18,32 6,25 6,11" fill="#181b3eee" stroke="#4ef6ff" strokeWidth="2" />
      <polygon points="18,10 25,14 25,22 18,26 11,22 11,14" stroke="#b37cff" strokeWidth="1.4" />
    </svg>,
    <svg key="prism" viewBox="0 0 36 36" fill="none">
      <polygon points="18,5 31,28 5,28" fill="#1c1942ee" stroke="#ff5cc8" strokeWidth="2" />
      <path d="M18 11v13M12 24h12" stroke="#4ef6ff" strokeWidth="1.5" />
    </svg>,
    <svg key="shard" viewBox="0 0 36 36" fill="none">
      <polygon points="18,4 28,18 18,32 8,18" fill="#38efba33" stroke="#38efba" strokeWidth="2" />
      <circle cx="18" cy="18" r="3" fill="#38efba" />
    </svg>,
    <svg key="grid" viewBox="0 0 36 36" fill="none">
      <rect x="7" y="7" width="22" height="22" rx="4" fill="#141630ee" stroke="#b37cff" strokeWidth="1.8" />
      <path d="M7 15h22M7 22h22M15 7v22M22 7v22" stroke="#4ef6ff" strokeWidth="1.1" opacity=".7" />
    </svg>,
  ],
  beach: [
    <svg key="shell" viewBox="0 0 36 36" fill="none">
      <path d="M6 21C6 12.5 11.4 7 18 7s12 5.5 12 14l-5 6H11l-5-6Z" fill="#ffe6cb" stroke="#d88c5c" strokeWidth="1.8" />
      <path d="M18 8v19M12 10l3 17M24 10l-3 17" stroke="#d88c5c" strokeWidth="1.3" strokeLinecap="round" />
    </svg>,
    <svg key="starfish" viewBox="0 0 36 36" fill="none">
      <path d="M18 4l3.8 9.2L31.5 14l-7.2 6.5L26.4 30 18 25.1 9.6 30l2.1-9.5L4.5 14l9.7-.8Z" fill="#ff8f6b" stroke="#c95638" strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="18" cy="18" r="1.6" fill="#fff2dc" />
    </svg>,
    <svg key="wave" viewBox="0 0 36 36" fill="none">
      <path d="M5 21c4-7 10-10 16-8 4 1.2 5 5 2 6.5-2.5 1.2-5-.6-4-3 1-2.5 4.5-3 8.5-1.5 2.5 1 4 3 4.5 5v6H5v-5Z" fill="#46b6d6" stroke="#155c78" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>,
    <svg key="sun" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="7.5" fill="#ffd25a" stroke="#e5922d" strokeWidth="1.7" />
      <path d="M18 4v4M18 28v4M4 18h4M28 18h4M8.1 8.1l2.8 2.8M25.1 25.1l2.8 2.8M27.9 8.1l-2.8 2.8M10.9 25.1l-2.8 2.8" stroke="#e5922d" strokeWidth="2" strokeLinecap="round" />
    </svg>,
    <svg key="hibiscus" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="11" r="5.5" fill="#ff8798" />
      <circle cx="24.5" cy="16" r="5.5" fill="#ff7388" />
      <circle cx="22" cy="23.5" r="5.5" fill="#ff8798" />
      <circle cx="14" cy="23.5" r="5.5" fill="#ff7388" />
      <circle cx="11.5" cy="16" r="5.5" fill="#ff8798" />
      <circle cx="18" cy="18" r="3" fill="#ffe168" />
    </svg>,
    <svg key="palm" viewBox="0 0 36 36" fill="none">
      <path d="M18 29c0-7 1-11 4-15M18 17c-4-4-10-4-13-1M18 17c-2-6-6-10-10-11M18 16c4-5 10-6 13-3M18 18c5-2 9 0 12 4" stroke="#2c8f68" strokeWidth="2.3" strokeLinecap="round" />
    </svg>,
  ],
  cosmos: [
    <svg key="saturn" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="7.5" fill="#c9b4ff" stroke="#f5ecff" strokeWidth="1.4" />
      <ellipse cx="18" cy="18" rx="14.5" ry="4.5" transform="rotate(-24 18 18)" stroke="#7be0ff" strokeWidth="2" />
    </svg>,
    <svg key="cmoon" viewBox="0 0 36 36" fill="none">
      <path d="M23 7a11 11 0 1 0 6 19.2A9.5 9.5 0 0 1 23 7Z" fill="#ffe9a8" stroke="#fff6d6" strokeWidth="1.4" />
      <circle cx="26" cy="10" r="1.5" fill="#7be0ff" />
    </svg>,
    <svg key="cstar" viewBox="0 0 36 36" fill="none">
      <path d="M18 4l3 11 11 3-11 3-3 11-3-11-11-3 11-3Z" fill="#fff6d6" stroke="#7be0ff" strokeWidth="1.3" />
      <circle cx="28" cy="9" r="1.8" fill="#ff9de2" />
    </svg>,
    <svg key="comet" viewBox="0 0 36 36" fill="none">
      <path d="M7 29L22 14M10 22l9-9M15 27l8-8" stroke="#7be0ff" strokeWidth="2" strokeLinecap="round" />
      <circle cx="25" cy="11" r="4.5" fill="#fff6d6" stroke="#ff9de2" strokeWidth="1.5" />
    </svg>,
    <svg key="orbit" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="4" fill="#ff9de2" />
      <ellipse cx="18" cy="18" rx="13" ry="5.5" transform="rotate(35 18 18)" stroke="#7be0ff" strokeWidth="1.5" />
      <ellipse cx="18" cy="18" rx="13" ry="5.5" transform="rotate(-35 18 18)" stroke="#c9b4ff" strokeWidth="1.5" />
    </svg>,
    <svg key="diamond" viewBox="0 0 36 36" fill="none">
      <polygon points="18,6 28,18 18,30 8,18" fill="#232856ee" stroke="#ff9de2" strokeWidth="1.8" />
      <circle cx="18" cy="18" r="2.8" fill="#fff6d6" />
    </svg>,
  ],
  cartoon: [
    <svg key="cstar" viewBox="0 0 36 36" fill="none">
      <path d="M18 4l3.9 8.8 9.6 1-7.2 6.4 2 9.4-8.3-4.9-8.3 4.9 2-9.4-7.2-6.4 9.6-1Z" fill="#ffd94a" stroke="#2b241d" strokeWidth="2.3" strokeLinejoin="round" />
    </svg>,
    <svg key="squiggle" viewBox="0 0 36 36" fill="none">
      <path d="M6 21c3-7 7-7 10 0s7 7 10 0 4-5 5-3" stroke="#ff665a" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M6 21c3-7 7-7 10 0s7 7 10 0 4-5 5-3" stroke="#2b241d" strokeWidth="1.6" strokeLinecap="round" />
    </svg>,
    <svg key="clover" viewBox="0 0 36 36" fill="none">
      <circle cx="14" cy="13" r="5" fill="#63d48a" stroke="#2b241d" strokeWidth="2" />
      <circle cx="22" cy="13" r="5" fill="#63d48a" stroke="#2b241d" strokeWidth="2" />
      <circle cx="14" cy="21" r="5" fill="#63d48a" stroke="#2b241d" strokeWidth="2" />
      <circle cx="22" cy="21" r="5" fill="#63d48a" stroke="#2b241d" strokeWidth="2" />
      <path d="M18 23v8" stroke="#2b241d" strokeWidth="2.4" strokeLinecap="round" />
    </svg>,
    <svg key="puff" viewBox="0 0 36 36" fill="none">
      <path d="M9 24h18a5 5 0 0 0 .5-9.95A6.5 6.5 0 0 0 15 12a5.5 5.5 0 0 0-5.4 4.5A4 4 0 0 0 9 24Z" fill="#7ec9ff" stroke="#2b241d" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>,
    <svg key="heart" viewBox="0 0 36 36" fill="none">
      <path d="M18 29S7 22 7 13.5A6 6 0 0 1 18 10a6 6 0 0 1 11 3.5C29 22 18 29 18 29Z" fill="#ff748b" stroke="#2b241d" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>,
    <svg key="spark" viewBox="0 0 36 36" fill="none">
      <path d="M18 5l3 10 10 3-10 3-3 10-3-10-10-3 10-3Z" fill="#fffdf2" stroke="#2b241d" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>,
  ],
  trainer: [
    <svg key="ball" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="12" fill="#fffdf5" stroke="#1e2d48" strokeWidth="2.3" />
      <path d="M6 18a12 12 0 0 1 24 0H6Z" fill="#ef4747" stroke="#1e2d48" strokeWidth="2.3" />
      <circle cx="18" cy="18" r="3.8" fill="#fffdf5" stroke="#1e2d48" strokeWidth="2.3" />
    </svg>,
    <svg key="great" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="12" fill="#fffdf5" stroke="#1e2d48" strokeWidth="2.3" />
      <path d="M6 18a12 12 0 0 1 24 0H6Z" fill="#3283e0" stroke="#1e2d48" strokeWidth="2.3" />
      <path d="M9 11l4 4M27 11l-4 4" stroke="#ef4747" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="18" cy="18" r="3.6" fill="#fffdf5" stroke="#1e2d48" strokeWidth="2.2" />
    </svg>,
    <svg key="leaf" viewBox="0 0 36 36" fill="none">
      <path d="M8 26C8 14 17 8 28 8c0 11-6 20-18 20l-2-2Z" fill="#4ec774" stroke="#1e2d48" strokeWidth="2.1" strokeLinejoin="round" />
      <path d="M10 26L23 13" stroke="#1e2d48" strokeWidth="1.8" strokeLinecap="round" />
    </svg>,
    <svg key="volt" viewBox="0 0 36 36" fill="none">
      <polygon points="20,4 9,20 17,20 15,32 27,15 19,15" fill="#facc3c" stroke="#1e2d48" strokeWidth="2.1" strokeLinejoin="round" />
    </svg>,
    <svg key="drop" viewBox="0 0 36 36" fill="none">
      <path d="M18 6s9 10 9 16.5A9 9 0 0 1 9 22.5C9 16 18 6 18 6Z" fill="#4eb6f7" stroke="#1e2d48" strokeWidth="2.1" strokeLinejoin="round" />
      <circle cx="14.5" cy="21" r="1.8" fill="#ffffff" />
    </svg>,
    <svg key="star" viewBox="0 0 36 36" fill="none">
      <path d="M18 5l3.5 8 8.5.8-6.4 5.7 1.9 8.5-7.5-4.4-7.5 4.4 1.9-8.5-6.4-5.7 8.5-.8Z" fill="#facc3c" stroke="#2459a8" strokeWidth="2.1" strokeLinejoin="round" />
    </svg>,
  ],
  gadget: [
    <svg key="bell" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="11" fill="#ffd94a" stroke="#1f5ca8" strokeWidth="2.2" />
      <path d="M8 15.5h20" stroke="#1f5ca8" strokeWidth="2.2" />
      <circle cx="18" cy="21" r="2.5" fill="#1f5ca8" />
      <path d="M18 23.5v4.5" stroke="#1f5ca8" strokeWidth="2.2" strokeLinecap="round" />
    </svg>,
    <svg key="copter" viewBox="0 0 36 36" fill="none">
      <ellipse cx="18" cy="11" rx="13" ry="3" fill="#ffd94a" stroke="#1f5ca8" strokeWidth="2" />
      <path d="M18 11v12" stroke="#1f5ca8" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M12 25c0-3 12-3 12 0v3H12v-3Z" fill="#46a5f7" stroke="#1f5ca8" strokeWidth="2" />
    </svg>,
    <svg key="pocket" viewBox="0 0 36 36" fill="none">
      <path d="M7 14h22v3a11 11 0 0 1-22 0v-3Z" fill="#ffffff" stroke="#2b8be0" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M9 14h18" stroke="#e94e5a" strokeWidth="2.6" strokeLinecap="round" />
    </svg>,
    <svg key="door" viewBox="0 0 36 36" fill="none">
      <rect x="9" y="5" width="18" height="26" rx="2.5" fill="#ff73a1" stroke="#1f5ca8" strokeWidth="2.2" />
      <rect x="12" y="8" width="12" height="19" rx="1" fill="#ffa3c2" stroke="#1f5ca8" strokeWidth="1.5" />
      <circle cx="22" cy="18" r="1.5" fill="#ffd94a" />
    </svg>,
    <svg key="dorayaki" viewBox="0 0 36 36" fill="none">
      <ellipse cx="18" cy="21" rx="12" ry="6" fill="#d9873e" stroke="#6b3b18" strokeWidth="1.9" />
      <ellipse cx="18" cy="18" rx="11.5" ry="2.5" fill="#6b3b18" />
      <ellipse cx="18" cy="15" rx="12" ry="6" fill="#eda355" stroke="#6b3b18" strokeWidth="1.9" />
    </svg>,
    <svg key="gspark" viewBox="0 0 36 36" fill="none">
      <path d="M18 5l3 10 10 3-10 3-3 10-3-10-10-3 10-3Z" fill="#46d6b5" stroke="#1f5ca8" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>,
  ],
  bricks: [
    <svg key="b2x2" viewBox="0 0 36 36" fill="none">
      <rect x="6" y="10" width="24" height="20" rx="3" fill="#e05b32" stroke="#992f12" strokeWidth="2" />
      <circle cx="13" cy="16" r="3" fill="#f27a52" stroke="#992f12" strokeWidth="1.4" />
      <circle cx="23" cy="16" r="3" fill="#f27a52" stroke="#992f12" strokeWidth="1.4" />
      <circle cx="13" cy="24" r="3" fill="#f27a52" stroke="#992f12" strokeWidth="1.4" />
      <circle cx="23" cy="24" r="3" fill="#f27a52" stroke="#992f12" strokeWidth="1.4" />
    </svg>,
    <svg key="b1x2" viewBox="0 0 36 36" fill="none">
      <rect x="10" y="7" width="7" height="4" rx="1" fill="#3a8ee6" stroke="#1c5799" strokeWidth="1.5" />
      <rect x="19" y="7" width="7" height="4" rx="1" fill="#3a8ee6" stroke="#1c5799" strokeWidth="1.5" />
      <rect x="6" y="11" width="24" height="17" rx="2.5" fill="#459bf2" stroke="#1c5799" strokeWidth="2" />
    </svg>,
    <svg key="stud" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="11" fill="#facc3c" stroke="#b58312" strokeWidth="2.1" />
      <circle cx="18" cy="18" r="6" fill="#ffe16b" stroke="#b58312" strokeWidth="1.6" />
    </svg>,
    <svg key="bpurple" viewBox="0 0 36 36" fill="none">
      <rect x="10" y="8" width="7" height="4" rx="1" fill="#8b5ce6" stroke="#532d9c" strokeWidth="1.5" />
      <rect x="19" y="8" width="7" height="4" rx="1" fill="#8b5ce6" stroke="#532d9c" strokeWidth="1.5" />
      <rect x="6" y="12" width="24" height="15" rx="2.5" fill="#9a6ef0" stroke="#532d9c" strokeWidth="2" />
    </svg>,
    <svg key="bflower" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="10" r="4.5" fill="#ff7096" stroke="#a63254" strokeWidth="1.6" />
      <circle cx="25" cy="16" r="4.5" fill="#ff7096" stroke="#a63254" strokeWidth="1.6" />
      <circle cx="22" cy="24" r="4.5" fill="#ff7096" stroke="#a63254" strokeWidth="1.6" />
      <circle cx="14" cy="24" r="4.5" fill="#ff7096" stroke="#a63254" strokeWidth="1.6" />
      <circle cx="11" cy="16" r="4.5" fill="#ff7096" stroke="#a63254" strokeWidth="1.6" />
      <circle cx="18" cy="18" r="4" fill="#facc3c" stroke="#a63254" strokeWidth="1.6" />
    </svg>,
    <svg key="bgreen" viewBox="0 0 36 36" fill="none">
      <rect x="12" y="7" width="12" height="5" rx="1.2" fill="#46ba6c" stroke="#226e3c" strokeWidth="1.6" />
      <rect x="8" y="12" width="20" height="16" rx="2.5" fill="#52c97a" stroke="#226e3c" strokeWidth="2" />
    </svg>,
  ],
  clay: [
    <svg key="cblossom" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="10.5" r="5.5" fill="#f2a696" />
      <circle cx="25" cy="15.5" r="5.5" fill="#f5b4a6" />
      <circle cx="22.5" cy="23.5" r="5.5" fill="#f2a696" />
      <circle cx="13.5" cy="23.5" r="5.5" fill="#f5b4a6" />
      <circle cx="11" cy="15.5" r="5.5" fill="#f2a696" />
      <circle cx="18" cy="18" r="4" fill="#f9dc8c" />
    </svg>,
    <svg key="cleaf" viewBox="0 0 36 36" fill="none">
      <path d="M9 26C9 14 17 8 27 8c0 10-6 18-18 18Z" fill="#9bc7a4" stroke="#6c9a76" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M12 23l10-10" stroke="#e8f3e6" strokeWidth="1.8" strokeLinecap="round" />
    </svg>,
    <svg key="ccloud" viewBox="0 0 36 36" fill="none">
      <path d="M9 24h18a5 5 0 0 0 .5-9.95A6.5 6.5 0 0 0 15 12a5.5 5.5 0 0 0-5.4 4.5A4 4 0 0 0 9 24Z" fill="#f6efe2" stroke="#cbbba3" strokeWidth="1.8" />
    </svg>,
    <svg key="csun" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="10" fill="#f7d58b" stroke="#c89a4d" strokeWidth="1.8" />
      <circle cx="15" cy="15" r="2.2" fill="#fff7df" opacity=".8" />
    </svg>,
    <svg key="cmoon" viewBox="0 0 36 36" fill="none">
      <path d="M23 7a11 11 0 1 0 6 19.2A9.5 9.5 0 0 1 23 7Z" fill="#b7c6eb" stroke="#7c8ebe" strokeWidth="1.8" />
    </svg>,
    <svg key="cstar" viewBox="0 0 36 36" fill="none">
      <path d="M18 5c2.2 5.5 3.5 7.8 9 9.5-5.5 1.8-6.8 4-9 9.5-2.2-5.5-3.5-7.7-9-9.5 5.5-1.7 6.8-4 9-9.5Z" fill="#d3b7e6" stroke="#9674ad" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>,
  ],
  popart: [
    <svg key="pow" viewBox="0 0 36 36" fill="none">
      <polygon points="18,3 22,11 31,7 26,16 33,22 24,24 26,33 18,27 10,33 12,24 3,22 10,16 5,7 14,11" fill="#ffd43b" stroke="#111111" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>,
    <svg key="zap" viewBox="0 0 36 36" fill="none">
      <polygon points="21,3 9,19 17,19 14,33 27,16 19,16" fill="#00d4ff" stroke="#111111" strokeWidth="2.3" strokeLinejoin="round" />
    </svg>,
    <svg key="dots" viewBox="0 0 36 36" fill="none">
      <circle cx="12" cy="12" r="4.5" fill="#ff3b7f" stroke="#111111" strokeWidth="2" />
      <circle cx="24" cy="13" r="3.5" fill="#ffd43b" stroke="#111111" strokeWidth="2" />
      <circle cx="17" cy="24" r="4" fill="#9dff3b" stroke="#111111" strokeWidth="2" />
    </svg>,
    <svg key="bang" viewBox="0 0 36 36" fill="none">
      <rect x="6" y="5" width="24" height="26" rx="5" fill="#ff4d6d" stroke="#111111" strokeWidth="2.4" />
      <path d="M18 10v10" stroke="#fff8eb" strokeWidth="4" strokeLinecap="round" />
      <circle cx="18" cy="25.5" r="2.2" fill="#fff8eb" />
    </svg>,
    <svg key="hdiamond" viewBox="0 0 36 36" fill="none">
      <polygon points="18,4 31,18 18,32 5,18" fill="#9dff3b" stroke="#111111" strokeWidth="2.3" strokeLinejoin="round" />
      <circle cx="18" cy="18" r="3.5" fill="#111111" />
    </svg>,
    <svg key="speech" viewBox="0 0 36 36" fill="none">
      <path d="M6 9h24v15H16l-6 5v-5H6V9Z" fill="#ffffff" stroke="#111111" strokeWidth="2.3" strokeLinejoin="round" />
      <circle cx="13" cy="16.5" r="1.8" fill="#111111" />
      <circle cx="18" cy="16.5" r="1.8" fill="#111111" />
      <circle cx="23" cy="16.5" r="1.8" fill="#111111" />
    </svg>,
  ],
  matsuri: [
    <svg key="onigiri" viewBox="0 0 36 36" fill="none">
      <path d="M18 6c4 0 11 11 11 17 0 4-3 6-11 6S7 27 7 23c0-6 7-17 11-17Z" fill="#fff9ee" stroke="#5b4332" strokeWidth="2" />
      <rect x="13" y="21" width="10" height="8" rx="1.5" fill="#2d3b2d" />
    </svg>,
    <svg key="dango" viewBox="0 0 36 36" fill="none">
      <path d="M10 28L26 8" stroke="#8a5a36" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="23" cy="11.5" r="4.3" fill="#ff9eb5" stroke="#5b4332" strokeWidth="1.6" />
      <circle cx="18" cy="17.5" r="4.3" fill="#fff9ee" stroke="#5b4332" strokeWidth="1.6" />
      <circle cx="13" cy="23.5" r="4.3" fill="#8bd185" stroke="#5b4332" strokeWidth="1.6" />
    </svg>,
    <svg key="lantern" viewBox="0 0 36 36" fill="none">
      <rect x="13" y="5" width="10" height="3" rx="1" fill="#47392e" />
      <ellipse cx="18" cy="18" rx="9" ry="10.5" fill="#ff744d" stroke="#5b4332" strokeWidth="1.9" />
      <path d="M10 15h16M10 21h16" stroke="#b53d20" strokeWidth="1.3" />
      <rect x="13" y="28" width="10" height="3" rx="1" fill="#47392e" />
    </svg>,
    <svg key="taiyaki" viewBox="0 0 36 36" fill="none">
      <path d="M7 18c4-7 12-8 18-3l5-4v14l-5-4c-6 5-14 4-18-3Z" fill="#e69e4c" stroke="#5b4332" strokeWidth="1.9" strokeLinejoin="round" />
      <circle cx="13" cy="17" r="1.4" fill="#5b4332" />
    </svg>,
    <svg key="uchiwa" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="15" r="10" fill="#7ec9e8" stroke="#5b4332" strokeWidth="1.8" />
      <path d="M18 25v7" stroke="#8a5a36" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="18" cy="14" r="3" fill="#fff9ee" />
    </svg>,
    <svg key="mstar" viewBox="0 0 36 36" fill="none">
      <path d="M18 6c3 4 3 8 0 11-3-3-3-7 0-11Zm10 7c-4 3-8 3-10 0 2-3 6-3 10 0Zm-3 13c-4-2-6-6-3-10 3 2 5 6 3 10Zm-14 0c-2-4 0-8 3-10 3 4 1 8-3 10Zm-3-13c4-3 8-3 10 0-2 3-6 3-10 0Z" fill="#f7b6c2" stroke="#9e5a68" strokeWidth="1.2" />
    </svg>,
  ],
  sakura: [
    <svg key="s1" viewBox="0 0 36 36" fill="none">
      <path d="M18 5c3 4 4 8 0 11-4-3-3-7 0-11Zm11 8c-4 3-8 4-11 0 3-4 7-3 11 0Zm-4 14c-4-3-7-7-3-11 4 2 5 6 3 11Zm-14 0c-2-5-1-9 3-11 4 4 1 8-3 11Zm-4-14c4-3 8-4 11 0-3 4-7 3-11 0Z" fill="#f7b7c8" stroke="#d8829a" strokeWidth="1.2" />
      <circle cx="18" cy="18" r="2.2" fill="#fff4d6" />
    </svg>,
    <svg key="s2" viewBox="0 0 36 36" fill="none">
      <path d="M18 6c7 3 11 10 9 18-7 2-15-2-17-10 3-3 5-5 8-8Z" fill="#ffc8d8" stroke="#df8fa6" strokeWidth="1.2" />
    </svg>,
    <svg key="s3" viewBox="0 0 36 36" fill="none">
      <path d="M11 26c0-10 7-17 16-17 0 9-7 17-16 17Z" fill="#b7d9b8" stroke="#7aa87c" strokeWidth="1.3" />
      <path d="M13 24l11-11" stroke="#eef8ee" strokeWidth="1.3" strokeLinecap="round" />
    </svg>,
    <svg key="s4" viewBox="0 0 36 36" fill="none">
      <path d="M18 7l2.6 8.4L29 18l-8.4 2.6L18 29l-2.6-8.4L7 18l8.4-2.6Z" fill="#fff4e0" stroke="#e2a5b6" strokeWidth="1.3" />
    </svg>,
    <svg key="s5" viewBox="0 0 36 36" fill="none">
      <path d="M10 14c4-5 11-6 16-2-2 7-8 12-16 11-1-3-1-6 0-9Z" fill="#f9c2d1" stroke="#d8829a" strokeWidth="1.2" />
    </svg>,
    <svg key="s6" viewBox="0 0 36 36" fill="none">
      <circle cx="15" cy="16" r="5" fill="#ffd6e3" stroke="#d8829a" strokeWidth="1.2" />
      <circle cx="22" cy="21" r="4" fill="#f7b7c8" stroke="#d8829a" strokeWidth="1.2" />
    </svg>,
  ],
  pixel: [
    <svg key="pgem" viewBox="0 0 36 36" fill="none" shapeRendering="crispEdges">
      <path d="M12 6h12v4h4v8h-4v4h-4v4h-4v-4h-4v-4H8v-8h4V6Z" fill="#3be8ff" />
      <path d="M14 10h8v4h2v4h-4v4h-4v-4h-4v-4h2v-4Z" fill="#b7f8ff" />
    </svg>,
    <svg key="pheart" viewBox="0 0 36 36" fill="none" shapeRendering="crispEdges">
      <path d="M8 10h6v2h4v-2h6v2h4v8h-4v4h-4v4h-4v-4h-4v-4H8v-8h4v-2Z" fill="#ff4d88" />
      <rect x="11" y="13" width="3" height="3" fill="#ffc4d9" />
    </svg>,
    <svg key="pcoin" viewBox="0 0 36 36" fill="none" shapeRendering="crispEdges">
      <path d="M12 6h12v3h3v18h-3v3H12v-3H9V9h3V6Z" fill="#ffd43b" />
      <rect x="16" y="11" width="4" height="14" fill="#fff3b0" />
    </svg>,
    <svg key="pcursor" viewBox="0 0 36 36" fill="none" shapeRendering="crispEdges">
      <path d="M9 6h4v4h4v4h4v4h4v4h-6v6h-4v-6H9V6Z" fill="#ffffff" />
      <path d="M12 10h2v10h4v4h2v-6h3v-2h-4v-4h-4v-2h-3Z" fill="#c77dff" />
    </svg>,
    <svg key="pstar" viewBox="0 0 36 36" fill="none" shapeRendering="crispEdges">
      <path d="M16 5h4v8h8v4h-4v4h4v6h-6v-4h-8v4H8v-6h4v-4H8v-4h8V5Z" fill="#ffd43b" />
    </svg>,
    <svg key="pspark" viewBox="0 0 36 36" fill="none" shapeRendering="crispEdges">
      <rect x="16" y="6" width="4" height="24" fill="#c77dff" />
      <rect x="6" y="16" width="24" height="4" fill="#c77dff" />
      <rect x="14" y="14" width="8" height="8" fill="#ffffff" />
    </svg>,
  ],
  manga: [
    <svg key="m1" viewBox="0 0 36 36" fill="none">
      <path d="M18 5c7 3 11 10 9 18-7 2-15-2-17-10 3-3 5-5 8-8Z" fill="#ffffff" stroke="#111111" strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M14 14l9 8" stroke="#111111" strokeWidth="1.6" strokeLinecap="round" />
    </svg>,
    <svg key="m2" viewBox="0 0 36 36" fill="none">
      <path d="M18 4l2.8 11.2L32 18l-11.2 2.8L18 32l-2.8-11.2L4 18l11.2-2.8Z" fill="#111111" />
      <path d="M18 11l1.4 5.6L25 18l-5.6 1.4L18 25l-1.4-5.6L11 18l5.6-1.4Z" fill="#ffffff" />
    </svg>,
    <svg key="m3" viewBox="0 0 36 36" fill="none">
      <path d="M6 27L28 7M12 29L30 13M5 20L21 6" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
    </svg>,
    <svg key="m4" viewBox="0 0 36 36" fill="none">
      <polygon points="18,4 22,12 31,9 26,17 33,23 23,24 24,32 17,26 9,31 12,22 4,19 12,14 8,6 15,11" fill="#ffffff" stroke="#111111" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>,
    <svg key="m5" viewBox="0 0 36 36" fill="none">
      <path d="M18 6c4 5 7 10 7 15a7 7 0 1 1-14 0c0-5 3-10 7-15Z" fill="#ffffff" stroke="#111111" strokeWidth="2.2" />
      <path d="M15 21a3 3 0 0 0 3 3" stroke="#111111" strokeWidth="1.8" strokeLinecap="round" />
    </svg>,
    <svg key="m6" viewBox="0 0 36 36" fill="none">
      <polygon points="18,5 30,18 18,31 6,18" fill="#111111" />
      <polygon points="18,11 24,18 18,25 12,18" fill="#ffffff" />
    </svg>,
  ],
  'color-manga': [
    <svg key="cm1" viewBox="0 0 36 36" fill="none">
      <path d="M18 6c7 3 11 10 9 18-7 2-15-2-17-10 3-3 5-5 8-8Z" fill="#ff84ad" stroke="#141414" strokeWidth="2.1" strokeLinejoin="round" />
      <path d="M14 14l9 8" stroke="#141414" strokeWidth="1.4" strokeLinecap="round" />
    </svg>,
    <svg key="cm2" viewBox="0 0 36 36" fill="none">
      <polygon points="18,4 22,12 31,9 26,17 33,23 23,24 24,32 17,26 9,31 12,22 4,19 12,14 8,6 15,11" fill="#ffd447" stroke="#141414" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>,
    <svg key="cm3" viewBox="0 0 36 36" fill="none">
      <path d="M6 27L28 7" stroke="#3aa8ff" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M12 29L30 13" stroke="#ff5e7e" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M5 20L21 6" stroke="#141414" strokeWidth="2.2" strokeLinecap="round" />
    </svg>,
    <svg key="cm4" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="10" fill="#f79c34" stroke="#141414" strokeWidth="2.2" />
      <circle cx="15" cy="15" r="3" fill="#ffe48f" />
    </svg>,
    <svg key="cm5" viewBox="0 0 36 36" fill="none">
      <polygon points="18,5 30,18 18,31 6,18" fill="#8b6eff" stroke="#141414" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="18,11 24,18 18,25 12,18" fill="#fffdf9" />
    </svg>,
    <svg key="cm6" viewBox="0 0 36 36" fill="none">
      <path d="M18 4l3 11 11 3-11 3-3 11-3-11-11-3 11-3Z" fill="#46d497" stroke="#141414" strokeWidth="2" strokeLinejoin="round" />
    </svg>,
  ],
};

export default function ThemeFloaters({ theme }: { theme: Theme }) {
  const items = floatersByTheme[theme] ?? floatersByTheme.dusk;
  return (
    <div className="theme-floaters" aria-hidden="true">
      {items.map((svg, index) => (
        <span key={`${theme}-${index}`} className={`theme-floater tf-${index + 1}`}>
          {svg}
        </span>
      ))}
    </div>
  );
}
