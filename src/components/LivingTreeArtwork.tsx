import { motion } from 'framer-motion'

interface LivingTreeArtworkProps {
  treeGrowthStage: number
  fruitsEarned: string[]
}

const FIREFLIES = [
  { cx: 480, cy: 1450, r: 4, d: 3.6, delay: 0.2 },
  { cx: 880, cy: 1320, r: 3.5, d: 4.2, delay: 0.9 },
  { cx: 1520, cy: 1420, r: 4.5, d: 3.8, delay: 0.5 },
  { cx: 520, cy: 960, r: 4, d: 4.4, delay: 1.1 },
  { cx: 1860, cy: 940, r: 4.2, d: 3.5, delay: 0.3 },
  { cx: 660, cy: 520, r: 4.5, d: 4.0, delay: 1.4 },
  { cx: 1720, cy: 480, r: 4, d: 3.9, delay: 0.7 },
  { cx: 1180, cy: 260, r: 5, d: 4.6, delay: 0.1 },
  { cx: 1020, cy: 840, r: 3.5, d: 3.7, delay: 1.6 },
  { cx: 1390, cy: 790, r: 3.8, d: 4.1, delay: 0.8 },
]

export function LivingTreeArtwork({ treeGrowthStage, fruitsEarned }: LivingTreeArtworkProps) {
  return (
    <svg
      viewBox="0 0 2400 1800"
      className="w-[2400px] h-[1800px] pointer-events-none select-none"
    >
      <defs>
        <linearGradient id="skyAtmos" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#082417" />
          <stop offset="45%" stopColor="#061b12" />
          <stop offset="100%" stopColor="#030f0a" />
        </linearGradient>

        <radialGradient id="canopySun" cx="50%" cy="15%" r="60%">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0.22" />
          <stop offset="50%" stopColor="#34d399" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#030f0a" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="barkMain" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#26160c" />
          <stop offset="28%" stopColor="#462918" />
          <stop offset="55%" stopColor="#583520" />
          <stop offset="82%" stopColor="#382112" />
          <stop offset="100%" stopColor="#1e1108" />
        </linearGradient>

        <linearGradient id="barkDark" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3d2415" />
          <stop offset="100%" stopColor="#1c1008" />
        </linearGradient>

        <linearGradient id="foliageBack" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0f472d" />
          <stop offset="100%" stopColor="#072416" />
        </linearGradient>

        <linearGradient id="foliageMid" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#196942" />
          <stop offset="100%" stopColor="#0c3a24" />
        </linearGradient>

        <linearGradient id="foliageSun" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2e8b57" />
          <stop offset="100%" stopColor="#145333" />
        </linearGradient>

        <linearGradient id="sunBeam" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#fef3c7" stopOpacity="0" />
        </linearGradient>

        <radialGradient id="amberGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Atmospheric Backdrop */}
      <rect x="0" y="0" width="2400" height="1800" fill="url(#skyAtmos)" />
      <rect x="0" y="0" width="2400" height="1800" fill="url(#canopySun)" />

      {/* Volumetric Sun Shafts */}
      <polygon points="820,0 1080,0 640,1450 260,1450" fill="url(#sunBeam)" />
      <polygon points="1240,0 1540,0 1980,1450 1560,1450" fill="url(#sunBeam)" />

      {/* Distant Forest Silhouettes (3 Parallax Depths) */}
      <path
        d="M0 1480 Q180 1320 340 1410 T680 1370 T1060 1430 T1460 1360 T1880 1420 T2400 1360 L2400 1800 L0 1800 Z"
        fill="#061f14"
      />
      <path
        d="M0 1560 Q260 1440 520 1520 T1040 1490 T1580 1530 T2120 1470 L2400 1520 L2400 1800 L0 1800 Z"
        fill="#082819"
      />
      {/* Mossy Forest Floor */}
      <path
        d="M0 1640 Q600 1560 1200 1600 T2400 1630 L2400 1800 L0 1800 Z"
        fill="#0b311f"
      />

      {/* Deep Back Canopy Shadow Layer (Organic Scalloped Foliage) */}
      <g fill="url(#foliageBack)">
        <path d="M220 960 C160 830, 320 710, 480 760 C550 640, 770 640, 860 760 C980 730, 1080 860, 1000 980 C930 1070, 340 1090, 220 960 Z" />
        <path d="M1380 940 C1310 820, 1450 690, 1620 740 C1720 620, 1960 640, 2060 760 C2220 750, 2280 910, 2170 1020 C2050 1120, 1460 1080, 1380 940 Z" />
        <path d="M360 490 C300 350, 480 220, 680 270 C790 150, 1030 170, 1110 310 C1190 420, 1090 580, 920 610 C710 640, 420 610, 360 490 Z" />
        <path d="M1260 440 C1230 270, 1420 130, 1650 180 C1790 110, 2040 190, 2090 360 C2150 510, 1980 640, 1790 640 C1540 650, 1300 590, 1260 440 Z" />
        <path d="M840 240 C820 90, 1040 15, 1220 45 C1400 10, 1600 110, 1540 260 C1480 380, 920 380, 840 240 Z" />
      </g>

      {/* ANCIENT LIVING TREE — ORGANIC ROOTS, TRUNK & GNARLED BOUGHS */}
      <g>
        {/* Spreading Buttress Roots */}
        <path
          d="M1070 1340 C980 1440, 840 1520, 520 1635 C650 1645, 860 1590, 1030 1475 C1065 1545, 960 1630, 810 1710 C950 1690, 1085 1595, 1135 1470 Z"
          fill="url(#barkDark)"
        />
        <path
          d="M1330 1340 C1420 1440, 1560 1520, 1890 1635 C1750 1645, 1540 1590, 1370 1475 C1335 1545, 1440 1630, 1590 1710 C1450 1690, 1315 1595, 1265 1470 Z"
          fill="url(#barkDark)"
        />
        <path
          d="M1140 1390 C1120 1510, 1060 1620, 995 1735 L1120 1745 C1155 1625, 1185 1515, 1200 1410 C1215 1515, 1245 1625, 1280 1745 L1405 1735 C1340 1620, 1280 1510, 1260 1390 Z"
          fill="url(#barkMain)"
        />

        {/* Massive Gnarled Main Trunk */}
        <path
          d="M1055 1410 C1085 1230, 1105 1040, 1090 840 C1075 640, 1040 480, 990 340 L1145 310 C1175 430, 1190 520, 1205 585 C1225 510, 1265 400, 1310 270 L1445 310 C1385 470, 1340 650, 1325 840 C1310 1040, 1325 1230, 1355 1410 Z"
          fill="url(#barkMain)"
        />

        {/* Organic Sweeping Bough — Circuit Grove (Left) */}
        <path
          d="M1110 1120 C940 1105, 740 1165, 540 1125 C400 1095, 310 1030, 265 965 C340 1005, 450 1035, 580 1045 C750 1055, 920 1020, 1105 1055 Z"
          fill="url(#barkMain)"
        />
        <path
          d="M990 1060 C850 960, 680 915, 460 890 C570 885, 740 905, 975 995 Z"
          fill="url(#barkDark)"
        />

        {/* Organic Sweeping Bough — Code Branch (Right) */}
        <path
          d="M1290 1090 C1470 1075, 1680 1140, 1890 1100 C2025 1075, 2110 990, 2145 900 C2070 960, 1965 995, 1840 1005 C1660 1015, 1480 980, 1295 1025 Z"
          fill="url(#barkMain)"
        />
        <path
          d="M1410 1030 C1550 930, 1730 885, 1930 830 C1810 835, 1640 875, 1425 975 Z"
          fill="url(#barkDark)"
        />

        {/* Upper-Left Bough — AI Grove */}
        <path
          d="M1115 720 C940 660, 740 680, 560 630 C445 595, 405 510, 425 420 C465 495, 545 545, 675 565 C835 590, 980 595, 1120 655 Z"
          fill="url(#barkMain)"
        />
        <path
          d="M960 610 C840 500, 720 430, 540 380 C660 395, 815 445, 995 570 Z"
          fill="url(#barkDark)"
        />

        {/* Upper-Right & Crown Bough — Robotics Realm */}
        <path
          d="M1295 695 C1465 635, 1675 660, 1845 605 C1955 570, 2005 475, 1965 375 C1920 455, 1845 505, 1720 530 C1570 555, 1430 565, 1295 630 Z"
          fill="url(#barkMain)"
        />
        <path
          d="M1355 470 C1450 380, 1590 325, 1785 280 C1650 285, 1490 330, 1345 415 Z"
          fill="url(#barkDark)"
        />

        {/* Subtle Bark Grain & Knots */}
        <g stroke="#221309" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.65">
          <path d="M1160 1280 Q1145 1120 1165 960" />
          <path d="M1235 1310 Q1255 1140 1230 950" />
          <path d="M1195 920 Q1185 780 1205 640" />
          <ellipse cx="1185" cy="1080" rx="14" ry="26" />
        </g>

        {/* Glowing Energy Sap Veins */}
        <motion.g
          fill="none"
          stroke="#fbbf24"
          strokeWidth={2 + treeGrowthStage * 0.5}
          strokeLinecap="round"
          strokeDasharray="10 16"
          animate={{ opacity: [0.22, 0.65, 0.22] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M1200 1560 Q1195 1260 1200 940 Q1190 620 1200 220" />
          <path d="M1195 1090 Q900 1070 460 1040" />
          <path d="M1205 1060 Q1520 1040 1940 1010" />
          <path d="M1195 685 Q920 620 530 530" />
          <path d="M1205 660 Q1510 595 1860 500" />
        </motion.g>
      </g>

      {/* FIVE DISTINCT GROVE ENVIRONMENTAL LANDMARKS */}

      {/* 1. Roots of Knowledge — Ancient Carved Archway & Lantern Door */}
      <g transform="translate(1152, 1300)">
        <path d="M10 110 L10 42 C10 10, 86 10, 86 42 L86 110 Z" fill="#1b1109" stroke="#92400e" strokeWidth="4" />
        <circle cx="48" cy="60" r="28" fill="url(#amberGlow)" />
        <path d="M26 110 L26 52 C26 30, 70 30, 70 52 L70 110 Z" fill="#f59e0b" opacity="0.55" />
      </g>

      {/* 2. Circuit Grove — Wooden Lantern Workshop & Hanging Energy Bulbs */}
      <g transform="translate(340, 875)">
        <rect x="0" y="34" width="84" height="58" rx="6" fill="#4a2c18" stroke="#b45309" strokeWidth="3" />
        <polygon points="-12,38 42,-8 96,38" fill="#134e31" stroke="#34d399" strokeWidth="2" />
        <rect x="30" y="54" width="24" height="38" rx="4" fill="#fbbf24" opacity="0.75" />
        <circle cx="42" cy="70" r="34" fill="url(#amberGlow)" />
      </g>

      {/* 3. Code Branch — Floating Rune Scrolls & Script Lanterns */}
      <g transform="translate(1960, 865)">
        <rect x="0" y="10" width="46" height="64" rx="8" fill="#0d3b26" stroke="#34d399" strokeWidth="2.5" />
        <line x1="10" y1="28" x2="36" y2="28" stroke="#6ee7b7" strokeWidth="3" strokeLinecap="round" />
        <line x1="10" y1="42" x2="30" y2="42" stroke="#fde68a" strokeWidth="3" strokeLinecap="round" />
        <line x1="10" y1="56" x2="36" y2="56" stroke="#6ee7b7" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* 4. AI Grove — Luminous Neural Mycelium Web */}
      <g stroke="#c4b5fd" strokeWidth="2" opacity="0.45" fill="none">
        <path d="M520 430 L640 390 L760 450 L620 510 Z" />
        <path d="M640 390 L720 320 L860 390" />
        <circle cx="640" cy="390" r="6" fill="#ddd6fe" />
        <circle cx="760" cy="450" r="5" fill="#ddd6fe" />
        <circle cx="520" cy="430" r="5" fill="#ddd6fe" />
      </g>

      {/* 5. Robotics Realm — Brass Clockwork Gears & Crown Observatory */}
      <g transform="translate(1840, 420)" opacity="0.7">
        <circle cx="0" cy="0" r="34" fill="none" stroke="#d97706" strokeWidth="7" strokeDasharray="10 8" />
        <circle cx="0" cy="0" r="14" fill="#78350f" stroke="#fbbf24" strokeWidth="3" />
        <circle cx="52" cy="34" r="22" fill="none" stroke="#b45309" strokeWidth="5" strokeDasharray="7 6" />
      </g>
      {/* Level 100 Crown Sanctuary */}
      <g transform="translate(1200, 185)">
        <circle cx="0" cy="0" r="78" fill="url(#amberGlow)" />
      </g>

      {/* Foreground Lush Organic Foliage Clusters */}
      <g fill="url(#foliageMid)" opacity="0.88">
        <path d="M180 940 C150 860, 260 790, 350 830 C410 760, 520 790, 540 870 C470 920, 250 960, 180 940 Z" />
        <path d="M1880 860 C1930 770, 2080 760, 2150 840 C2210 890, 2140 990, 2030 980 C1940 970, 1850 920, 1880 860 Z" />
        <path d="M940 190 C970 95, 1130 50, 1240 85 C1360 55, 1480 120, 1440 215 C1340 255, 1020 250, 940 190 Z" />
      </g>

      {/* Progressive Blossoms & Harvested Fruits */}
      {treeGrowthStage >= 2 && (
        <g fill="url(#foliageSun)" opacity="0.85">
          <path d="M560 760 C600 690, 720 680, 770 750 C710 790, 600 800, 560 760 Z" />
          <path d="M1610 750 C1660 680, 1780 690, 1820 760 C1760 800, 1650 790, 1610 750 Z" />
        </g>
      )}
      {fruitsEarned.length > 0 && (
        <g>
          {fruitsEarned.map((_, idx) => (
            <circle
              key={idx}
              cx={960 + idx * 120}
              cy={540 + (idx % 2) * 70}
              r="11"
              fill="#fbbf24"
              stroke="#fef3c7"
              strokeWidth="2.5"
            />
          ))}
        </g>
      )}

      {/* Drifting Forest Fireflies */}
      {FIREFLIES.map((f, idx) => (
        <motion.circle
          key={idx}
          cx={f.cx}
          cy={f.cy}
          r={f.r}
          fill="#fde68a"
          animate={{
            y: [0, -26, 0],
            opacity: [0.25, 0.95, 0.25],
            scale: [0.85, 1.35, 0.85],
          }}
          transition={{ duration: f.d, delay: f.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </svg>
  )
}
