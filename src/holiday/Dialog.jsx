import { useEffect, useRef } from 'react';
import Icon from '../components/Icon.jsx';
export default function HolidayDialog({ title, children, onClose, className='', closeLabel='닫기' }) {
  const dialog = useRef(null);
  useEffect(()=>{
    const node=dialog.current;
    if(!node) return;
    const previous=document.activeElement;
    const oldOverflow=document.body.style.overflow;
    document.body.style.overflow='hidden';
    if (!node.open) node.showModal();
    return ()=>{
      if(node.open) node.close();
      document.body.style.overflow=oldOverflow;
      if(previous?.isConnected) previous.focus({preventScroll:true});
    };
  },[]);
  return <dialog ref={dialog} aria-label={title} className={`holiday-dialog ${className}`} onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===e.currentTarget&&className!=='unwrap-dialog')onClose();}}>
    <div className="dialog-inner"><button type="button" className="dialog-close icon-button" aria-label={closeLabel} onClick={onClose}><Icon name="close" size={22}/></button>{children}</div>
  </dialog>;
}
