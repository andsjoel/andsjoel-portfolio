function LeftCanopy() {
  return (
    <g data-element="canopy-left" className="tree-motion canopy-left">
      <path fill="var(--green-deep)" d="M-420-210H562C611-161 650-119 673-53C697 17 663 77 592 88C559 94 522 80 497 100C467 125 435 153 385 151C347 149 324 135 294 150C253 171 229 208 181 211C126 215 104 182 68 189C5 201-15 237-75 220C-214 181-323 157-420 173Z" />
      <path fill="var(--green)" d="M-420-210H471C504-161 575-134 599-80C621-30 582 17 536 21C489 25 476-6 433 9C390 24 370 55 324 53C273 51 249 22 209 39C167 57 149 99 95 96C45 93 9 62-39 76C-151 108-285 80-420 81Z" />
      <path className="canopy-leaf" fill="var(--green-leaf)" d="M499 53C524 27 573 16 614 25C646 32 652 52 623 68C581 91 531 79 499 53Z" />
      <path className="canopy-leaf" fill="var(--green)" d="M236 132C221 89 246 61 286 51C317 44 343 54 325 83C305 115 269 133 236 132Z" />
    </g>
  )
}

function RightCanopy() {
  return (
    <g data-element="canopy-right" className="tree-motion canopy-right">
      <path fill="var(--green-deep)" d="M2340-220H1392C1332-173 1285-112 1280-53C1272 10 1312 48 1371 46C1411 45 1434 34 1462 55C1502 85 1536 109 1583 104C1627 99 1652 83 1681 108C1715 137 1756 163 1807 147C1853 133 1862 103 1903 121C1980 154 2041 163 2093 137C2164 102 2215 129 2340 116Z" />
      <path fill="var(--green)" d="M2340-224H1449C1401-161 1351-123 1347-70C1342-16 1395 13 1447 6C1480 2 1509-27 1544-11C1587 7 1594 44 1648 43C1690 42 1718 12 1752 29C1792 49 1823 81 1868 69C1928 54 1956 26 2015 47C2119 85 2227 24 2340 51Z" />
      <path className="canopy-leaf" fill="var(--green-leaf)" d="M1482 24C1448 30 1404 13 1381-13C1358-36 1372-52 1403-46C1436-40 1471-14 1482 24Z" />
      <path className="canopy-leaf" fill="var(--green)" d="M1725 79C1744 48 1787 38 1817 46C1844 53 1844 69 1824 83C1790 104 1753 98 1725 79Z" />
    </g>
  )
}

export function LeftForegroundTree() {
  return (
    <g data-element="foreground-tree-left" className="tree-frame-left">
      <path
        data-element="branch-left"
        className="tree-motion branch-left"
        fill="var(--wood-outline)"
        d="M152 416C189 292 258 201 377 144C431 118 488 88 521 23L550 36C523 104 468 143 395 178C297 225 218 317 168 457Z"
      />
      <g data-element="tree-trunk-left">
        <path fill="var(--wood-outline)" d="M22 1460C100 1165 122 937 128 713C135 485 114 304 52 117C28 43-7-34-62-102L76-116C150 30 174 198 185 363C201 609 189 838 240 1104C264 1228 307 1357 357 1460Z" />
        <path fill="var(--wood-dark)" d="M104 1460C164 1179 169 958 169 718C169 485 145 303 102 146C81 74 55 5 20-51L63-72C116 26 148 155 161 241C207 538 178 902 243 1180C268 1286 310 1394 331 1460Z" />
      </g>
      <LeftCanopy />
    </g>
  )
}

export function RightForegroundTree() {
  return (
    <g data-element="foreground-tree-right" className="tree-frame-right">
      <path
        data-element="branch-right"
        className="tree-motion branch-right"
        fill="var(--wood-outline)"
        d="M1811 418C1750 317 1679 246 1584 200C1519 169 1485 103 1447-5L1478-16C1512 77 1547 140 1606 170C1707 220 1776 286 1830 376Z"
      />
      <g data-element="tree-trunk-right">
        <path fill="var(--wood-outline)" d="M1655 1460C1760 1218 1771 980 1769 738C1768 558 1790 369 1850 190C1875 117 1905 52 1947-30L2028-48C1936 117 1883 304 1865 492C1842 723 1859 1035 1963 1255C1993 1319 2031 1391 2081 1460Z" />
        <path fill="var(--wood-dark)" d="M1729 1460C1807 1240 1810 1036 1804 801C1800 584 1822 357 1897 159C1913 117 1935 63 1961 18L2000-15C1937 104 1903 218 1874 362C1835 557 1841 743 1868 962C1889 1140 1937 1309 2003 1460Z" />
      </g>
      <RightCanopy />
    </g>
  )
}
