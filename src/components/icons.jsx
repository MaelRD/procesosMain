import React from 'react';

// icons.jsx — minimal lucide-style stroke icons
const _i = ({ children, size = 16, stroke = 1.6 }) =>
<svg width={size} height={size} viewBox="0 0 24 24" fill="none"
stroke="currentColor" strokeWidth={stroke}
strokeLinecap="round" strokeLinejoin="round"
style={{ flex: '0 0 auto' }}>
    {children}
  </svg>;


export const IconSearch = (p) => <_i {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></_i>;
export const IconArrow = (p) => <_i {...p}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></_i>;
export const IconArrowUp = (p) => <_i {...p}><path d="M7 17 17 7" /><path d="M8 7h9v9" /></_i>;
export const IconChevR = (p) => <_i {...p}><path d="m9 6 6 6-6 6" /></_i>;
export const IconChevD = (p) => <_i {...p}><path d="m6 9 6 6 6-6" /></_i>;
export const IconCheck = (p) => <_i {...p}><path d="M20 6 9 17l-5-5" /></_i>;
export const IconSun = (p) => <_i {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></_i>;
export const IconMoon = (p) => <_i {...p}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" /></_i>;
export const IconClock = (p) => <_i {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></_i>;
export const IconBook = (p) => <_i {...p}><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 1 4 17.5z" /><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20" /></_i>;
export const IconPlay = (p) => <_i {...p}><path d="m7 4 13 8L7 20Z" /></_i>;
export const IconStar = (p) => <_i {...p}><path d="m12 2 3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z" /></_i>;
export const IconBookmark = (p) => <_i {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></_i>;
export const IconHome = (p) => <_i {...p}><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10" /></_i>;
export const IconCart = (p) => <_i {...p}><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M2 3h3l2.5 12h12l2-8H6" /></_i>;
export const IconReceipt = (p) => <_i {...p}><path d="M4 2v20l3-2 3 2 3-2 3 2 3-2 1 2V2z" /><path d="M8 7h8M8 11h8M8 15h5" /></_i>;
export const IconBox = (p) => <_i {...p}><path d="m21 8-9-5-9 5 9 5 9-5z" /><path d="M3 8v8l9 5 9-5V8" /><path d="m12 13 0 8" /></_i>;
export const IconUsers = (p) => <_i {...p}><circle cx="9" cy="8" r="4" /><path d="M2 21a7 7 0 0 1 14 0" /><path d="M17 11a4 4 0 0 0 0-8" /><path d="M22 21a7 7 0 0 0-6-7" /></_i>;
export const IconWallet = (p) => <_i {...p}><path d="M3 7a2 2 0 0 1 2-2h13v4" /><path d="M3 7v12a2 2 0 0 0 2 2h16V9H5a2 2 0 0 1-2-2z" /><circle cx="17" cy="15" r="1" /></_i>;
export const IconCalc = (p) => <_i {...p}><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M8 6h8M8 10h2M12 10h2M16 10h0M8 14h2M12 14h2M16 14h0M8 18h2M12 18h2M16 18h0" /></_i>;
export const IconChart = (p) => <_i {...p}><path d="M3 3v18h18" /><path d="m7 14 4-4 3 3 5-6" /></_i>;
export const IconSpark = (p) => <_i {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" /></_i>;
export const IconLayers = (p) => <_i {...p}><path d="m12 2 10 6-10 6L2 8z" /><path d="m2 13 10 6 10-6" /><path d="m2 18 10 6 10-6" /></_i>;
export const IconFlash = (p) => <_i {...p}><path d="M13 2 3 14h8l-1 8 10-12h-8z" /></_i>;
export const IconShield = (p) => <_i {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></_i>;
export const IconCommand = (p) => <_i {...p}><path d="M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3z" /></_i>;
export const IconFilter = (p) => <_i {...p}><path d="M3 5h18l-7 9v6l-4-2v-4z" /></_i>;
export const IconCode = (p) => <_i {...p}><path d="m8 8-5 4 5 4" /><path d="m16 8 5 4-5 4" /><path d="m14 4-4 16" /></_i>;
export const IconBolt = (p) => <_i {...p}><path d="m13 2-9 13h7l-1 7 9-13h-7z" /></_i>;
export const IconCircle = (p) => <_i {...p}><circle cx="12" cy="12" r="9" /></_i>;
export const IconDot = (p) => <_i {...p}><circle cx="12" cy="12" r="2.5" fill="currentColor" /></_i>;
export const IconExternal = (p) => <_i {...p}><path d="M14 3h7v7" /><path d="m10 14 11-11" /><path d="M21 14v7H3V3h7" /></_i>;
export const IconCopy = (p) => <_i {...p}><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M5 16V5a2 2 0 0 1 2-2h11" /></_i>;
export const IconLink = (p) => <_i {...p}><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" /><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" /></_i>;
export const IconHash = (p) => <_i {...p}><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18" /></_i>;
export const IconList = (p) => <_i {...p}><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></_i>;
export const IconGrid = (p) => <_i {...p}><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></_i>;
export const IconLock = (p) => <_i {...p}><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></_i>;
export const IconLightbulb = (p) => <_i {...p}><path d="M9 18h6M10 22h4M12 2a6 6 0 0 0-4 10c1.5 1.5 2 3 2 4h4c0-1 .5-2.5 2-4a6 6 0 0 0-4-10z" /></_i>;
export const IconWarn = (p) => <_i {...p}><path d="m12 2 10 18H2z" /><path d="M12 9v5M12 18h.01" /></_i>;
export const IconInfo = (p) => <_i {...p}><circle cx="12" cy="12" r="9" /><path d="M12 8h.01M11 12h1v5h1" /></_i>;
export const IconUser = (p) => <_i {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></_i>;
export const IconBell = (p) => <_i {...p}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8" /><path d="M10 20a2 2 0 0 0 4 0" /></_i>;
export const IconQ = (p) => <_i {...p}><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1 1-1 1.7M12 17h.01" /></_i>;
export const IconClose = (p) => <_i {...p}><path d="M6 6 18 18M18 6 6 18" /></_i>;
export const IconRefresh = (p) => <_i {...p}><path d="M21 12a9 9 0 1 1-3-6.7L21 8" /><path d="M21 3v5h-5" /></_i>;
export const IconEye = (p) => <_i {...p}><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" /><circle cx="12" cy="12" r="3" /></_i>;
export const IconLogo = ({ size = 22 }) =>
<svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <defs>
      <linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#B83A3A" />
        <stop offset="1" stopColor="#BBD5DA" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="28" height="28" rx="8" fill="url(#lg1)" style={{ fill: "rgb(255, 253, 253)" }} />
    <path d="M10 10v12M10 10h6a4 4 0 0 1 0 8h-6M19 14l3 3-3 3" stroke="#0a0a14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>;


