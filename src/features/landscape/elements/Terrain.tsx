export function DistantMountains() {
  return (
    <g fill="var(--green-pale)">
      <path d="M-900 526V433H-220C-12 434 68 373 173 382C266 390 317 428 398 410C455 397 499 354 558 358C648 364 662 454 749 495C775 507 804 516 830 526Z" />
      <path d="M1098 526C1141 507 1182 493 1217 476C1293 438 1315 391 1382 391C1454 391 1488 459 1571 464C1678 471 1777 379 1879 400C1976 420 2029 462 2180 445H2820V526Z" />
    </g>
  )
}

export function Coastline() {
  return (
    <g>
      <path fill="var(--cream)" d="M1173 532C1254 525 1374 502 1480 503L2180 506H2820V1500H730V1346C755 1199 837 1087 966 992C1088 902 1283 825 1327 739C1359 678 1314 627 1246 593C1204 572 1132 540 1173 532Z" />
      <path fill="var(--sand)" d="M1191 534C1270 525 1384 502 1480 503L2180 506H2820V1500H753V1346C778 1202 860 1094 988 1000C1110 910 1300 833 1343 745C1373 682 1332 628 1264 592C1224 571 1154 540 1191 534Z" />
    </g>
  )
}

export function NearMountains() {
  return (
    <g fill="var(--green)">
      <path d="M-900 350C-798 353-694 351-580 340C-459 325-339 331-220 325C-32 315 77 349 169 421C258 491 336 528 452 537C510 542 535 545 535 555C535 567 486 583 443 593C360 613 298 602 210 614C73 633-54 666-220 631C-336 607-454 614-580 637C-690 657-798 647-900 632Z" />
      <path d="M2820 363C2717 366 2609 367 2500 360C2393 353 2287 350 2180 350C2008 350 1899 364 1811 409C1743 444 1698 486 1626 503C1542 523 1481 502 1419 531C1403 539 1392 550 1413 561C1489 599 1593 621 1690 608C1861 586 1951 604 2180 643C2291 659 2397 650 2500 624C2607 597 2711 598 2820 614Z" />
    </g>
  )
}

function BotanicalCluster({ transform, secondary = false }: { transform: string; secondary?: boolean }) {
  return (
    <g transform={transform}>
      <g className={secondary ? 'foliage foliage-secondary' : 'foliage'}>
        <path fill="var(--green-leaf)" d="M0 0C-35-9-80-26-101-56C-119-81-112-96-90-94C-53-91-17-57 0 0Z" />
        <path fill="var(--green-pale)" d="M0 0C-24-35-37-84-24-113C-14-136 3-132 12-109C25-76 15-31 0 0Z" />
        <path fill="var(--green)" d="M0 0C10-44 43-82 72-83C92-83 96-71 87-55C72-27 37-9 0 0Z" />
        <path fill="var(--green-leaf)" d="M0 0C23-24 59-33 84-26C103-20 100-10 83-2C61 8 26 7 0 0Z" />
        <path fill="var(--green)" d="M0 0C-24 7-59 9-77-1C-91-9-87-20-71-22C-45-26-16-16 0 0Z" />
      </g>
    </g>
  )
}

export function Foreground() {
  return (
    <g fill="var(--green-deep)">
      <path d="M-900 986H-220C-15 904 119 918 257 961C371 996 450 986 551 1009C632 1027 690 1065 753 1111V1500H-900Z" />
      <path d="M1133 1115C1201 1065 1265 1004 1383 998C1468 994 1516 960 1603 951C1719 938 1782 967 1881 956C1994 944 2087 913 2180 917H2820V1500H1133Z" />
      <BotanicalCluster transform="translate(256 1001) rotate(-11) scale(1.12)" />
      <BotanicalCluster transform="translate(568 1055) rotate(15) scale(.6)" secondary />
      <BotanicalCluster transform="translate(1234 1072) rotate(-15) scale(.72)" secondary />
      <BotanicalCluster transform="translate(1634 980) rotate(12) scale(1.06)" />
    </g>
  )
}
