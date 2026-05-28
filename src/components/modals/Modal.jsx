import C from '../../constants/colors'

export default function Modal({ open, onClose, children }) {
  if (!open) return null
  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
      zIndex: 1000, display: 'flex', alignItems: 'flex-end',
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        background: C.white, borderRadius: '20px 20px 0 0',
        padding: '24px 20px', width: '100%', maxHeight: '85vh',
        overflowY: 'auto', boxSizing: 'border-box',
      }}>
        <div style={{
          width: 40, height: 4, background: C.gray200,
          borderRadius: 2, margin: '0 auto 20px',
        }} />
        {children}
      </div>
    </div>
  )
}