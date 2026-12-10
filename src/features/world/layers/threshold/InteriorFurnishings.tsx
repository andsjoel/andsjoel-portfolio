export function IndoorPlant() {
  return (
    <g data-element="indoor-plant" className="chalet-plant">
      <g transform="translate(0 -53)">
        <ellipse cx="1682" cy="984" rx="61" ry="8" fill="var(--chalet-contact)" />
        <g className="chalet-plant-leaves">
          <g fill="none" stroke="var(--green-deep)" strokeWidth="4" strokeLinecap="round">
            <path d="M1681 900C1673 851 1646 807 1629 780" />
            <path d="M1681 900C1686 856 1682 811 1679 781" />
            <path d="M1681 900C1684 849 1698 800 1723 768" />
            <path d="M1681 900C1691 870 1717 847 1745 835" />
            <path d="M1681 900C1672 875 1657 860 1637 850" />
          </g>
          <path fill="var(--green)" d="M1647 807C1610 799 1557 763 1562 741C1567 716 1602 729 1627 757C1644 775 1649 792 1647 807Z" />
          <path fill="var(--green-deep)" d="M1677 831C1647 796 1645 739 1661 718C1674 699 1694 721 1699 752C1704 784 1692 814 1677 831Z" />
          <path fill="var(--green-leaf)" d="M1690 799C1698 748 1730 713 1754 715C1774 717 1772 741 1750 764C1733 781 1710 792 1690 799Z" />
          <path fill="var(--green)" d="M1710 850C1724 818 1760 797 1785 806C1805 814 1793 833 1770 844C1750 853 1727 854 1710 850Z" />
          <path fill="var(--green-leaf)" d="M1669 867C1645 870 1613 858 1599 839C1584 818 1603 810 1625 820C1645 828 1662 848 1669 867Z" />
        </g>
        <path className="chalet-outline" fill="var(--chalet-ceramic)" d="M1624 896H1738L1725 969Q1723 984 1681 986Q1639 983 1636 970Z" />
        <ellipse className="chalet-outline" cx="1681" cy="895" rx="57" ry="13" fill="var(--chalet-timber-deep)" />
        <ellipse cx="1681" cy="894" rx="45" ry="8" fill="var(--chalet-ceramic-deep)" />
      </g>
    </g>
  )
}
