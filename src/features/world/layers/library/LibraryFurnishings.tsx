export function Armchair() {
  return (
    <g data-element="armchair">
      <ellipse cx="321" cy="1026" rx="158" ry="12" fill="var(--library-floor-shadow)" />
      <path fill="var(--wood-outline)" d="M201 972H222l-8 52h-16ZM427 972H449l4 52h-16Z" />
      <path className="library-line" fill="var(--chair-back)" d="M211 846v-71q0-64 62-66h88q62 0 70 58l8 81Z" />
      <path className="library-line" fill="var(--chair-main)" d="M202 824q-36 0-36 43v74q0 46 45 50h210q45 0 45-45v-80q0-41-36-41-28 0-37 35H240q-8-36-38-36Z" />
      <path fill="var(--chair-back)" d="M177 923q6 18 28 18h224q20 0 30-19v22q0 37-38 39H213q-36-2-36-39Z" />
      <path className="library-line" fill="var(--chair-seat)" d="M223 872q11-15 35-17h120q27 0 34 16l11 38q4 16-18 18H236q-24-1-21-15Z" />
      <path className="library-line" fill="var(--library-mustard)" d="M267 785q1-9 11-11l74-9q13-1 16 11l9 65q1 11-11 13l-82 8q-12 1-13-11Z" />
      <path fill="none" stroke="var(--book-ochre-dark)" strokeWidth="1.5" strokeLinecap="round" d="M277 792q42-2 80-13m-72 73q39-4 79-12" />
    </g>
  )
}

export function SideTable() {
  return (
    <g data-element="side-table">
      <ellipse cx="529" cy="1020" rx="59" ry="8" fill="var(--library-floor-shadow)" />
      <path fill="var(--wood-outline)" d="M485 915h12l-7 100h-12ZM559 915h12l7 100h-12Z" />
      <path className="library-line" fill="var(--wood-mid)" d="M468 903H586v13q-59 16-118 0Z" />
      <ellipse className="library-line" cx="527" cy="903" rx="59" ry="12" fill="var(--wood-glow)" />
      <path className="library-line" fill="var(--book-clay)" d="M492 893l43-5 18 7-45 5Z" />
      <path className="library-line" fill="var(--book-paper)" d="M534 873h22l-3 17q-7 6-16 0Z" />
      <path className="library-line" fill="none" d="M555 876q14-3 9 6-3 4-10 4" />
    </g>
  )
}

export function BookStacks() {
  return (
    <g data-element="floor-book-stacks" className="library-floor-books">
      <ellipse cx="1618" cy="1009" rx="116" ry="11" fill="var(--library-floor-shadow)" />
      <g className="library-line" data-element="book-stack-main">
        <path fill="var(--book-clay)" d="M1513 986l120-7 27 11v16l-121 5-26-12Z" />
        <path fill="var(--book-paper)" d="M1541 992l114-5v14l-114 5Z" />
        <path fill="var(--book-ink)" d="M1525 968l102-5 27 11v15l-102 6-27-11Z" />
        <path fill="var(--book-paper)" d="M1553 980l96-6v12l-96 6Z" />
        <path fill="var(--book-ochre)" d="M1539 950l90 6 21 11-91 2-20-10Z" />
      </g>
      <g className="library-line" data-element="book-stack-small">
        <path fill="var(--book-sage)" d="M1660 987l57-2 22 10v13l-57 2-22-10Z" />
        <path fill="var(--book-paper)" d="M1683 996l52-2v11l-52 2Z" />
        <path fill="var(--book-lilac)" d="M1667 974l50 3 17 11-53 1-14-8Z" />
      </g>
    </g>
  )
}
