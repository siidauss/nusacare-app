import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import C from '../constants/colors'
import { Header, Card, Input, Btn, MapPlaceholder, Screen, ScrollView } from '../components/ui/index'
import ModalFormulirTanggal from '../components/modals/ModalFormulirTanggal'

export default function LayananJenazah() {
  const navigate = useNavigate()
  const [showDate, setShowDate] = useState(false)
  const [tanggal, setTanggal] = useState('')

  return (
    <Screen style={{ background: C.gray50 }}>
      <Header title="Layanan Jenazah" />
      <ScrollView>
        {/* Banner */}
        <div style={{
          background: C.primary, borderRadius: 12,
          padding: '14px 16px', marginTop: 16, marginBottom: 16,
          display: 'flex', gap: 12, alignItems: 'center',
        }}>
          <div style={{ fontSize: 28 }}>📋</div>
          <div>
            <div style={{ color: C.white, fontWeight: 600, fontSize: 14 }}>Permintaan Layanan</div>
            <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 2 }}>
              Lengkapi formulir untuk respon cepat tim NU Peduli.
            </div>
          </div>
        </div>

        {/* Informasi Almarhum */}
        <Card style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14, color: C.textSec, fontSize: 14, fontWeight: 600 }}>
            👤 Informasi Almarhum
          </div>
          <Input label="Nama Almarhum/ah" placeholder="Masukkan nama sesuai KTP" />
          <div>
            <label style={{ fontSize: 12, fontWeight: 700, color: C.textSec, display: 'block', marginBottom: 6, letterSpacing: 0.8 }}>
              Tanggal Wafat
            </label>
            <div onClick={() => setShowDate(true)} style={{
              padding: '12px 14px', borderRadius: 10,
              border: `1.5px solid ${C.border}`, background: C.gray50,
              display: 'flex', justifyContent: 'space-between',
              cursor: 'pointer', fontSize: 14,
              color: tanggal ? C.text : C.textHint,
            }}>
              <span>{tanggal || 'dd/mm/yyyy'}</span>
              <span>📅</span>
            </div>
          </div>
        </Card>

        {/* Detail Penjemputan */}
        <Card style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, color: C.textSec, fontSize: 14, fontWeight: 600 }}>
            📍 Detail Penjemputan
          </div>
          <MapPlaceholder height={140} />
          <div onClick={() => {}} style={{
            textAlign: 'right', marginTop: 6, marginBottom: 12,
            fontSize: 12, color: C.primary, fontWeight: 600,
            display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
            gap: 4, cursor: 'pointer',
          }}>
            📍 Gunakan Lokasi Saat Ini
          </div>
          <Input label="Alamat Penjemputan" placeholder="Contoh: RSUD Cengkareng atau Alamat Rumah" />
        </Card>

        {/* Tujuan */}
        <Card style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, color: C.textSec, fontSize: 14, fontWeight: 600 }}>
            🌿 Tujuan
          </div>
          <Input label="Nama Pemakaman / Alamat Tujuan" placeholder="Masukkan lokasi pemakaman" icon="🔍" />
        </Card>

        {/* Infaq */}
        <div style={{
          textAlign: 'center', fontSize: 12, color: C.primary,
          marginBottom: 16, display: 'flex', alignItems: 'center',
          justifyContent: 'center', gap: 6,
        }}>
          🛡️ Layanan Tanpa Pungutan Biaya · Infaq Sukarela
        </div>

        <Btn onClick={() => navigate('/pesanan-berhasil')} icon="➤">Pesan Sekarang</Btn>
      </ScrollView>

      <ModalFormulirTanggal
        open={showDate}
        onClose={() => setShowDate(false)}
        onSelect={(d) => { setTanggal(d); setShowDate(false) }}
      />
    </Screen>
  )
}