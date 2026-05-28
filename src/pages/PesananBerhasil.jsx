// PesananBerhasil.jsx
import { useNavigate } from 'react-router-dom'
import C from '../constants/colors'
import { Card, Screen } from '../components/ui/index'

export default function PesananBerhasil() {
  const navigate = useNavigate()
  return (
    <Screen style={{
      background: 'linear-gradient(160deg, #C8E6E2 0%, #E8F5F3 60%, #F8FFFE 100%)',
      justifyContent: 'center', alignItems: 'center', padding: '0 24px',
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
        {/* Check */}
        <div style={{
          width: 90, height: 90, borderRadius: '50%',
          background: 'rgba(27,122,110,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20,
        }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%', background: C.primary,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: C.white, fontSize: 28, fontWeight: 700,
          }}>✓</div>
        </div>

        <h1 style={{ fontSize: 28, fontWeight: 800, color: C.text, marginBottom: 12 }}>Berhasil</h1>
        <p style={{ textAlign: 'center', color: C.textSec, fontSize: 14, lineHeight: 1.7, marginBottom: 28 }}>
          Tim kami akan segera menghubungi Anda dalam hitungan menit. Mohon tetap tenang dan siapkan pasien.
        </p>

        <Card style={{ width: '100%', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 14, borderBottom: `1px solid ${C.border}`, marginBottom: 14 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: C.primaryLight, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>⏱️</div>
            <div>
              <div style={{ fontSize: 12, color: C.textSec }}>Estimasi Respon</div>
              <div style={{ fontWeight: 700, fontSize: 16, color: C.text }}>1 - 3 Menit</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: '#FDEDEC', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🚑</div>
            <div>
              <div style={{ fontSize: 12, color: C.textSec }}>Layanan</div>
              <div style={{ fontWeight: 700, fontSize: 16, color: C.text }}>Ambulans Gawat Darurat</div>
            </div>
          </div>
        </Card>

        {/* Ambulance Banner */}
        <div style={{
          width: '100%', borderRadius: 14, overflow: 'hidden',
          position: 'relative', height: 120,
          background: 'linear-gradient(135deg, #1E3532 0%, #145F56 100%)',
          display: 'flex', alignItems: 'flex-end', marginBottom: 32,
        }}>
          <div style={{ fontSize: 64, position: 'absolute', right: 16, top: 8 }}>🚑</div>
          <div style={{ padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4AE08A', flexShrink: 0 }} />
            <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: 13 }}>Menghubungkan ke armada terdekat...</span>
          </div>
        </div>

        <button onClick={() => navigate('/home')} style={{
          background: 'transparent', border: 'none',
          color: C.primary, fontWeight: 600, fontSize: 15, cursor: 'pointer',
        }}>Kembali ke Beranda</button>
      </div>
    </Screen>
  )
}