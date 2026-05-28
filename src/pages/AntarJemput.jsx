import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import C from '../constants/colors'
import { Header, Card, Input, Btn, MapPlaceholder, Screen } from '../components/ui/index'
import ModalFormulirTanggal from '../components/modals/ModalFormulirTanggal'

export default function AntarJemput() {
  const navigate = useNavigate()
  const [showDate, setShowDate] = useState(false)
  const [tanggal, setTanggal] = useState('')

  return (
    <Screen style={{ background: C.gray50 }}>
      <Header title="Antar Jemput Pasien" />
      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 100 }}>
        {/* Map */}
        <div style={{ position: 'relative' }}>
          <MapPlaceholder height={200} />
          <div style={{
            position: 'absolute', bottom: 12, left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(255,255,255,0.95)',
            borderRadius: 20, padding: '6px 14px',
            fontSize: 12, fontWeight: 600, color: C.textSec,
            display: 'flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap',
          }}>
            📍 Estimasi 15-20 menit perjalanan
          </div>
        </div>

        <div style={{ padding: '0 16px' }}>
          {/* Rute */}
          <Card style={{ marginTop: 16, marginBottom: 12 }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, paddingTop: 14 }}>
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: C.primary, border: `3px solid ${C.primaryLight}`, flexShrink: 0 }} />
                <div style={{ width: 2, height: 20, background: C.border }} />
                <div style={{ width: 12, height: 12, borderRadius: '50%', border: `2px solid ${C.primary}`, flexShrink: 0 }} />
              </div>
              <div style={{ flex: 1 }}>
                <Input placeholder="Jl. Kramat Raya No. 164, Jakarta Pusat" />
                <Input placeholder="Tuliskan Rumah Sakit/Alamat Tujuan" />
              </div>
            </div>
          </Card>

          {/* Waktu */}
          <Card style={{ marginBottom: 12 }}>
            <div style={{ fontWeight: 700, fontSize: 15, color: C.text, marginBottom: 12 }}>
              Waktu Keberangkatan
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <label style={{ fontSize: 11, color: C.textSec, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4, marginBottom: 6 }}>
                  📅 Tanggal
                </label>
                <div onClick={() => setShowDate(true)} style={{
                  padding: '12px 14px', borderRadius: 10,
                  border: `1.5px solid ${C.border}`, background: C.gray50,
                  cursor: 'pointer', fontSize: 13,
                  color: tanggal ? C.text : C.textHint,
                }}>
                  {tanggal || 'mm/dd/yyyy'}
                </div>
              </div>
              <div>
                <label style={{ fontSize: 11, color: C.textSec, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4, marginBottom: 6 }}>
                  🕐 Waktu
                </label>
                <input type="time" style={{
                  width: '100%', padding: '12px 14px', borderRadius: 10,
                  border: `1.5px solid ${C.border}`, background: C.gray50,
                  fontSize: 13, boxSizing: 'border-box', fontFamily: 'inherit',
                }} />
              </div>
            </div>
          </Card>

          {/* Info */}
          <div style={{
            background: C.primaryLight, borderRadius: 12, padding: 14,
            display: 'flex', gap: 10, marginBottom: 20,
          }}>
            <span style={{ fontSize: 16 }}>ℹ️</span>
            <div style={{ fontSize: 12, color: C.textSec, lineHeight: 1.6 }}>
              Layanan ini khusus untuk pengantaran pasien rutin (kontrol, cuci darah, dll). Untuk kondisi darurat, silakan hubungi Hotline Utama.
            </div>
          </div>

          <Btn onClick={() => navigate('/pesanan-berhasil')} icon="➤">Pesan Transportasi</Btn>
        </div>
      </div>

      <ModalFormulirTanggal
        open={showDate}
        onClose={() => setShowDate(false)}
        onSelect={(d) => { setTanggal(d); setShowDate(false) }}
      />
    </Screen>
  )
}