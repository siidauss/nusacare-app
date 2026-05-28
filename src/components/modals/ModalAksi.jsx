import C from '../../constants/colors'
import Modal from './Modal'

export default function ModalAksi({ open, onClose, selected, onSelect }) {
  const options = ['Bencana', 'Kebakaran', 'Kecelakaan', 'Event', 'Jenazah']

  return (
    <Modal open={open} onClose={onClose}>
      <div style={{
        fontSize: 11, fontWeight: 700, color: C.textHint,
        letterSpacing: 1.5, textAlign: 'center', marginBottom: 16,
      }}>
        PILIH OPSI AKSI
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onSelect(opt)}
            style={{
              padding: '14px', borderRadius: 12,
              border: `1.5px solid ${selected === opt ? C.primary : C.border}`,
              background: selected === opt ? C.primaryLight : C.white,
              color: selected === opt ? C.primary : C.text,
              fontWeight: 700, fontSize: 14, cursor: 'pointer', letterSpacing: 1,
            }}
          >
            {opt.toUpperCase()}
          </button>
        ))}
      </div>
    </Modal>
  )
}