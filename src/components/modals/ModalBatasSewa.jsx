import { useState } from 'react'
import C from '../../constants/colors'
import Modal from './Modal'
import { Btn } from '../ui/index'

export default function ModalBatasSewa({ open, onClose, onConfirm }) {
  const [days, setDays] = useState(3)
  const pricePerDay = 150000
  const total = days * pricePerDay
  const endDate = new Date()
  endDate.setDate(endDate.getDate() + days)
  const fmtDate = (d) => d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })

  return (
    <Modal open={open} onClose={onClose}>
      <h3 style={{ fontSize: 20, fontWeight: 700, color: C.text, marginBottom: 6 }}>
        Durasi Sewa
      </h3>
      <p style={{ fontSize: 13, color: C.textSec, marginBottom: 24 }}>
        Tentukan berapa lama Anda akan menyewa unit ini.
      </p>

      {/* Counter */}
      <div style={{
        display: 'flex', alignItems: 'center',
        justifyContent: 'center', gap: 24, marginBottom: 20,
      }}>
        <button
          onClick={() => setDays((d) => Math.max(3, d - 1))}
          style={{
            width: 48, height: 48, borderRadius: 12,
            border: `2px solid ${C.primary}`, background: 'transparent',
            color: C.primary, fontSize: 22, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >−</button>

        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 40, fontWeight: 800, color: C.primary }}>{days}</div>
          <div style={{ fontSize: 12, color: C.textSec, fontWeight: 600, letterSpacing: 1 }}>HARI</div>
        </div>

        <button
          onClick={() => setDays((d) => d + 1)}
          style={{
            width: 48, height: 48, borderRadius: 12,
            border: 'none', background: C.primary,
            color: C.white, fontSize: 22, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >+</button>
      </div>

      {/* Info minimal */}
      <div style={{
        background: C.gray100, borderRadius: 10, padding: 12,
        marginBottom: 10, fontSize: 12, color: C.textSec,
        display: 'flex', gap: 8,
      }}>
        <span>ℹ️</span>
        <span>Minimal sewa adalah <strong>3 hari</strong> untuk menjamin efektivitas perawatan medis.</span>
      </div>

      {/* Info diskon */}
      {days >= 7 && (
        <div style={{
          background: C.primaryLight, borderRadius: 10, padding: 12,
          marginBottom: 10, fontSize: 12, color: C.primary,
          display: 'flex', gap: 8,
        }}>
          <span>🏷️</span>
          <span>Diskon 15% berlaku untuk durasi sewa lebih dari 7 hari.</span>
        </div>
      )}

      {/* Estimasi */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
        marginBottom: 20, padding: '12px 0', borderTop: `1px solid ${C.border}`,
      }}>
        <div>
          <div style={{ fontSize: 11, color: C.textHint }}>Estimasi Biaya</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: C.text }}>
            Rp {total.toLocaleString('id-ID')}
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11, color: C.textHint }}>Selesai pada</div>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.textSec }}>
            {fmtDate(endDate)}
          </div>
        </div>
      </div>

      <Btn onClick={onConfirm}>Konfirmasi Durasi</Btn>
    </Modal>
  )
}