export default function Ornament({ name='star', size=32, className='' }) {
  const art={
    star:<><path d="M16 1 18.8 12.3 30 16 18.8 19.1 16 31 13 19.1 2 16 13 12.3Z"/><path d="m6.5 6.5 4 4m11 11 4 4m0-19-4 4m-11 11-4 4" opacity=".65"/></>,
    gift:<><rect x="5" y="13" width="22" height="16" rx=".5"/><path d="M3 9h26v5H3zM16 9v20M16 9C2 9 7-2 12 4l4 5ZM16 9C30 9 25-2 20 4l-4 5Z"/></>,
    candle:<><path d="M12 14h8v14h-8zM8 29h16M16 13c-6-3-2-7 1-11-1 5 6 7-1 11Z"/><path d="m6 8-2-2m22 2 2-2M16 1v-1"/></>,
    ornament:<><path d="M13 4h6v5h-6zM16 4V1"/><circle cx="16" cy="19" r="11"/><path d="M5 19h22M16 8c-7 4-7 18 0 22m0-22c7 4 7 18 0 22M8 12l16 14m0-14L8 26" opacity=".65"/></>,
    tree:<><path d="m16 2 9 12h-5l9 10H3l9-10H7L16 2ZM16 24v6m-6 0h12"/><path d="M12 10h8M9 20h14" opacity=".6"/></>,
    seal:<><circle cx="16" cy="16" r="14"/><circle cx="16" cy="16" r="11"/><path d="M21 10c-2-4-10-2-10 2 0 5 11 2 10 7-1 5-9 5-12 1" strokeWidth="1.8"/></>,
    sound:<><path d="M4 13v6h5l7 6V7L9 13H4Z"/><path d="M20 11c4 3 4 7 0 10m4-14c7 5 7 13 0 18"/></>,
    mute:<><path d="M4 13v6h5l7 6V7L9 13H4Z"/><path d="m21 12 8 8m0-8-8 8"/></>,
  };
  return <svg aria-hidden="true" className={className} viewBox="0 0 32 32" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">{art[name] || art.star}</svg>;
}
