import { useNavigate } from 'react-router-dom'
import C from '../constants/colors'
import { Card, Btn, Screen } from '../components/ui/index'

export default function PembayaranBerhasil() {
  const navigate = useNavigate()

  return (
    <Screen style={{
      background: 'linear-gradient(160deg, #C8E6E2 0%, #E8F5F3 50%, #F8FFFE 100%)',
      justifyContent: 'center', alignItems: 'center', padding: '0 24px',
    }}>
      <div style={{ width: '100%' }}>
        {/* Check Icon */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
          <div style={{
            width: 80, height: 80, borderRadius: '50%', background: C.primary,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: C.white, fontSize: 32,
          }}>✓</div>
        </div>

        <h1 style={{ fontSize: 26, fontWeight: 800, color: C.primaryDark, textAlign: 'center', marginBottom: 10 }}>
          Pembayaran Berhasil!
        </h1>
        <p style={{ textAlign: 'center', color: C.textSec, fontSize: 13, marginBottom: 28, lineHeight: 1.6 }}>
          Transaksi Anda telah kami terima dan pesanan Anda sedang diproses.
        </p>

        {/* Ringkasan */}
        <Card style={{ marginBottom: 28 }}>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            paddingBottom: 14, borderBottom: `1px solid ${C.border}`, marginBottom: 14,
          }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: C.textHint, letterSpacing: 1.2 }}>
              RINGKASAN TRANSAKSI
            </span>
            <span style={{ fontSize: 18 }}>🧾</span>
          </div>
          {[
            { label: 'ID Transaksi', value: '#NC-98210-PAY', mono: true },
            { label: 'Metode Pembayaran', value: '💚 GoPay' },
          ].map((row) => (
            <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 13 }}>
              <span style={{ color: C.textSec }}>{row.label}</span>
              <span style={{ fontWeight: 600, color: C.text, fontFamily: row.mono ? 'monospace' : 'inherit' }}>{row.value}</span>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 12, borderTop: `1px solid ${C.border}` }}>
            <span style={{ fontWeight: 700, fontSize: 15, color: C.text }}>Total Bayar</span>
            <span style={{ fontWeight: 800, fontSize: 18, color: C.primary }}>IDR 450.000</span>
          </div>
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Btn onClick={() => navigate('/rincian-pesanan')}>Lihat Rincian Pesanan</Btn>
          <Btn variant="outline" onClick={() => navigate('/home')}>Kembali ke Beranda</Btn>
        </div>

        <div style={{
          textAlign: 'center', marginTop: 20, fontSize: 12, color: C.textSec,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
        }}>
          🛡️ Pembayaran Aman & Terenkripsi
        </div>
      </div>
    </Screen>
  )
}