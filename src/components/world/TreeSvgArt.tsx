import { WEB_FOUNDATIONS_NODES } from '@/data/treeData'

/**
 * Consistent 2D game-illustrated Living Tree SVG (1000 x 2100 viewBox)
 * Layered bark, organic roots, 4 scenery zones, foliage depth, and smooth winding path.
 */
export function TreeSvgArt({ completedCount }: { completedCount: number }) {
  // Nodes are ordered top->bottom in array; reverse to draw bottom->top winding path
  const bottomUp = [...WEB_FOUNDATIONS_NODES].reverse()

  const trailD = bottomUp.reduce((acc, node, idx) => {
    const x = node.xPct * 10
    const y = node.yPx
    if (idx === 0) return `M ${x} ${y}`
    const prev = bottomUp[idx - 1]
    const px = prev.xPct * 10
    const py = prev.yPx
    const midY = (py + y) / 2
    return `${acc} C ${px} ${midY}, ${x} ${midY}, ${x} ${y}`
  }, '')

  return (
    <svg
      viewBox="0 0 1000 2100"
      preserveAspectRatio="xMidYMin slice"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
    >
      <defs>
        {/* 4 Vertical Scenery Zones: Crown Sky -> High Boughs -> Mid Forest -> Earthy Roots */}
        <linearGradient id="worldZones" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0e2920" />
          <stop offset="22%" stopColor="#0a2018" />
          <stop offset="55%" stopColor="#081812" />
          <stop offset="82%" stopColor="#0b140e" />
          <stop offset="100%" stopColor="#080c09" />
        </linearGradient>

        <linearGradient id="barkTrunk" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#26170d" />
          <stop offset="32%" stopColor="#462b19" />
          <stop offset="58%" stopColor="#573620" />
          <stop offset="85%" stopColor="#341f11" />
          <stop offset="100%" stopColor="#1e1108" />
        </linearGradient>

        <linearGradient id="barkShadow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3a2314" />
          <stop offset="100%" stopColor="#1a0f08" />
        </linearGradient>

        <linearGradient id="leafDeep" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#134e31" />
          <stop offset="100%" stopColor="#082818" />
        </linearGradient>

        <linearGradient id="leafMid" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1f6f46" />
          <stop offset="100%" stopColor="#0e3c24" />
        </linearGradient>

        <linearGradient id="leafCrown" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2f8f5b" />
          <stop offset="100%" stopColor="#175434" />
        </linearGradient>
      </defs>

      {/* Sky-to-Roots Zone Backdrop */}
      <rect x="0" y="0" width="1000" height="2100" fill="url(#worldZones)" />

      {/* Distant Misty Forest Hills near Roots */}
      <path
        d="M0 1780 Q240 1690 480 1760 T1000 1730 L1000 2100 L0 2100 Z"
        fill="#0b1d14"
      />
      <path
        d="M0 1920 Q320 1850 640 1910 T1000 1885 L1000 2100 L0 2100 Z"
        fill="#0d2418"
      />

      {/* Canopy Back Foliage Layers */}
      <g fill="url(#leafDeep)">
        <path d="M120 260 C70 140, 240 30, 420 75 C500 10, 660 25, 730 95 C880 80, 950 200, 860 310 C750 400, 220 390, 120 260 Z" />
        <path d="M80 650 C40 540, 190 450, 340 495 C410 420, 620 430, 710 510 C840 485, 930 585, 860 680 C760 755, 190 760, 80 650 Z" />
        <path d="M110 1040 C75 940, 210 860, 350 905 C450 835, 650 855, 735 935 C865 925, 920 1030, 840 1110 C720 1175, 210 1170, 110 1040 Z" />
      </g>

      {/* Locked Track Branches (Extending Left & Right) */}
      {/* Full-stack with Supabase (Left, y=1330) */}
      <path
        d="M405 1360 C290 1350, 195 1380, 90 1330 C165 1335, 285 1300, 410 1305 Z"
        fill="url(#barkShadow)"
      />
      {/* AI Apps (Right, y=1010) */}
      <path
        d="M595 1040 C710 1030, 815 1060, 915 1010 C835 1010, 715 980, 590 985 Z"
        fill="url(#barkShadow)"
      />
      {/* Python & Data (Left, y=660) */}
      <path
        d="M415 690 C295 680, 195 710, 95 660 C175 660, 295 630, 420 635 Z"
        fill="url(#barkShadow)"
      />
      {/* Hardware & IoT (Right, y=320) */}
      <path
        d="M585 350 C705 340, 805 365, 905 320 C825 320, 705 290, 580 295 Z"
        fill="url(#barkShadow)"
      />

      {/* Ancient Spreading Roots (Bottom) */}
      <g fill="url(#barkShadow)">
        <path d="M405 1780 C340 1875, 220 1945, 75 2035 C180 2035, 310 1980, 405 1880 Z" />
        <path d="M595 1780 C660 1875, 780 1945, 925 2035 C820 2035, 690 1980, 595 1880 Z" />
        <path d="M445 1820 C425 1925, 370 2010, 310 2075 L420 2080 C455 1995, 480 1915, 500 1840 C520 1915, 545 1995, 580 2080 L690 2075 C630 2010, 575 1925, 555 1820 Z" />
      </g>

      {/* Main Organic Trunk */}
      <path
        d="M385 1840 C400 1620, 415 1390, 400 1150 C385 910, 415 670, 405 440 C395 280, 435 170, 465 110 L545 110 C575 175, 605 290, 595 450 C585 675, 615 915, 600 1155 C585 1395, 600 1620, 615 1840 Z"
        fill="url(#barkTrunk)"
      />

      {/* Bark Grain Texture */}
      <g stroke="#211309" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.55">
        <path d="M450 1760 Q435 1540 455 1340" />
        <path d="M545 1790 Q560 1560 540 1350" />
        <path d="M465 1240 Q455 1020 475 820" />
        <path d="M535 1180 Q550 960 525 740" />
        <path d="M485 620 Q475 430 495 240" />
      </g>

      {/* Mid & Crown Foliage Depth */}
      <g fill="url(#leafMid)" opacity="0.9">
        <path d="M180 230 C160 140, 290 70, 420 110 C490 50, 610 60, 670 120 C780 100, 845 185, 790 270 C700 330, 260 320, 180 230 Z" />
        <path d="M140 620 C120 550, 220 490, 315 525 C365 480, 455 495, 480 565 C430 620, 210 650, 140 620 Z" />
        <path d="M570 980 C620 905, 750 895, 825 965 C870 1015, 815 1095, 715 1085 C635 1075, 550 1030, 570 980 Z" />
      </g>

      {/* Living Tree Growth Rewards (New Leaves & Blossoms as learner progresses) */}
      {completedCount >= 1 && (
        <g fill="url(#leafCrown)" opacity="0.9">
          <path d="M350 1750 C330 1705, 395 1675, 435 1705 C410 1745, 370 1765, 350 1750 Z" />
          <circle cx="395" cy="1715" r="5" fill="#4ADE80" />
        </g>
      )}
      {completedCount >= 2 && (
        <g fill="url(#leafCrown)" opacity="0.9">
          <path d="M565 1650 C595 1605, 655 1625, 645 1670 C615 1685, 575 1675, 565 1650 Z" />
          <circle cx="615" cy="1645" r="5" fill="#fbbf24" />
        </g>
      )}

      {/* Organic Winding Climb Path */}
      <path
        d={trailD}
        fill="none"
        stroke="#1b1109"
        strokeWidth="16"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d={trailD}
        fill="none"
        stroke="#4ADE80"
        strokeWidth="3.5"
        strokeDasharray="10 12"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  )
}
