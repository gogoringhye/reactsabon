const paths = {
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
  bag: <><path d="M5 8h14l1.5 13H3.5L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>,
  menu: <><path d="M3 7h18M3 12h18M3 17h18"/></>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  right: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  left: <path d="M20 12H5m6-6-6 6 6 6"/>,
  plus: <path d="M5 12h14M12 5v14"/>,
  minus: <path d="M5 12h14"/>,
  trash: <><path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V3h6v4"/></>,
  check: <path d="m4 12 5 5L20 6"/>,
};
export default function Icon({ name, size = 22, filled = false }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
