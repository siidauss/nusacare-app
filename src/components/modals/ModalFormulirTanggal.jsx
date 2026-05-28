import { useState } from 'react'
import C from '../../constants/colors'
import Modal from './Modal'
import { Btn } from '../ui/index'

export default function ModalFormulirTanggal({ open, onClose, onSelect }) {
  const today = new Date()
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const [selected, setSelected] = useState(null)

  const months = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember']
  const days = ['Min','Sen','Sel','Rab','Kam','Jum','Sab']

  const firstDay = new Date(viewYear, viewMonth, 1).getDay()
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()
  const cells = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)]
  while (cells.length % 7 !== 0) cells.push(null)

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1) }
    else setViewMonth(m => m - 1)
  }
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1) }
    else setViewMonth(m => m + 1)
  }

  const handleSelect = () => {
    const dateStr = `${String(selected).padStart(2,'0')}/${String(viewMonth+1).padStart(2,'0')}/${viewYear}`
    onSelect(dateStr)
  }

  return (
    <Modal open={open} onClose={onClose}>
      {/* Date display */}
      <div style={{
        padding: '12px 14px', borderRadius: 10,
        border: `1.5px solid ${C.border}`, background: C.gray50,
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', marginBottom: 14, fontSize: 14,
        color: selected ? C.text : C.textHint,
      }}>
        <span>
          {selected
            ? `${String(selected).padStart(2,'0')}/${String(viewMonth+1).padStart(2,'0')}/${viewYear}`
            : 'dd/mm/yyyy'}
        </span>
        <span>📅</span>
      </div>

      {/* Month navigation */}
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', marginBottom: 14,
      }}>
        <div style={{ fontWeight: 600, fontSize: 15, color: C.text }}>
          {months[viewMonth]} {viewYear} ▾
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={prevMonth} style={{
            background: C.gray100, border: 'none', borderRadius: 8,
            width: 32, height: 32, cursor: 'pointer', fontSize: 16,
          }}>↑</button>
          <button onClick={nextMonth} style={{
            background: C.gray100, border: 'none', borderRadius: 8,
            width: 32, height: 32, cursor: 'pointer', fontSize: 16,
          }}>↓</button>
        </div>
      </div>

      {/* Calendar grid */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)',
        gap: 4, marginBottom: 8,
      }}>
        {/* Day headers */}
        {days.map((d) => (
          <div key={d} style={{
            textAlign: 'center', fontSize: 11,
            fontWeight: 700, color: C.textHint, padding: '4px 0',
          }}>{d}</div>
        ))}

        {/* Date cells */}
        {cells.map((day, i) => {
          const isToday = day === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear()
          const isSel = day === selected
          return (
            <div key={i} onClick={() => day && setSelected(day)} style={{
              textAlign: 'center', padding: '6px 0', borderRadius: 8,
              fontSize: 13, cursor: day ? 'pointer' : 'default',
              fontWeight: isToday || isSel ? 700 : 400,
              color: isSel ? C.white : isToday ? C.text : day ? C.text : C.textHint,
              background: isSel ? C.primary : isToday ? C.gray100 : 'transparent',
              border: isToday && !isSel ? `1.5px solid ${C.text}` : 'none',
            }}>{day || ''}</div>
          )
        })}
      </div>

      {/* Actions */}
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        paddingTop: 12, borderTop: `1px solid ${C.border}`,
      }}>
        <button onClick={() => setSelected(null)} style={{
          background: 'transparent', border: 'none',
          color: C.primary, fontWeight: 600, fontSize: 14, cursor: 'pointer',
        }}>Hapus</button>
        <button onClick={() => {
          const d = new Date()
          setSelected(d.getDate())
          setViewMonth(d.getMonth())
          setViewYear(d.getFullYear())
        }} style={{
          background: 'transparent', border: 'none',
          color: C.primary, fontWeight: 600, fontSize: 14, cursor: 'pointer',
        }}>Hari ini</button>
      </div>

      {selected && (
        <Btn onClick={handleSelect} style={{ marginTop: 12 }}>
          Pilih Tanggal
        </Btn>
      )}
    </Modal>
  )
}