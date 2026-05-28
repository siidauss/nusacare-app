import { useNavigate } from 'react-router-dom'
import C from '../constants/colors'
import { Header, Card, Badge, Btn, Screen, ScrollView } from '../components/ui/index'

export default function RincianPesanan() {
  const navigate = useNavigate()

  return (
    <Screen style={{ background: C.gray50 }}>
      <Header title="Rincian Pesanan" />
      <ScrollView>
        {/* Status Banner */}
        <div style={{
          background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDark} 100%)`,
          borderRadius: 16, padding: '16px', marginTop: 16, marginBottom: 12,
          display: 'flex', gap: 12, alignItems: 'center',
        }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: 'rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 22, flexShrink: 0,
          }}>🚛</div>
          <div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>ID Pesanan: #NC-52210-751</div>
            <div style={{ fontWeight: 700, fontSize: 16, color: C.white }}>Pesanan Sedang Diproses</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>Estimasi sampai hari ini, 14:20 WIB</div>
          </div>
        </div>

        {/* Produk */}
        <Card style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', gap: 12 }}>
            <div style={{
              width: 70, height: 70, borderRadius: 10, background: C.gray100,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 36, flexShrink: 0,
            }}>♿</div>
            <div style={{ flex: 1 }}>
              <div style={{ marginBottom: 4 }}><Badge label="Peralatan Medis" color="primary" /></div>
              <div style={{ fontWeight: 700, fontSize: 15, color: C.text }}>Sewa Kursi Roda Standard</div>
              <div style={{ fontSize: 12, color: C.textSec, marginTop: 2 }}>Paket Sewa Mingguan (7 Hari)</div>
              <div style={{ fontWeight: 700, color: C.primary, marginTop: 4 }}>
                Rp 150.000 <span style={{ fontWeight: 400, color: C.textSec, fontSize: 12 }}>/minggu</span>
              </div>
            </div>
          </div>
          <div style={{
            background: C.primaryLight, borderRadius: 8, padding: '8px 12px',
            marginTop: 12, fontSize: 12, color: C.primary,
            display: 'flex', alignItems: 'center', gap: 6,
          }}>
            ℹ️ Sisa masa sewa: 5 hari lagi
          </div>
        </Card>

        {/* Alamat */}
        <Card style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: C.textHint, letterSpacing: 1.2, marginBottom: 14 }}>
            ALAMAT PENGIRIMAN
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <span style={{ fontSize: 18, flexShrink: 0 }}>📍</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color: C.text }}>Budi Santoso (+62 812-3456-7890)</div>
              <div style={{ fontSize: 13, color: C.textSec, lineHeight: 1.5, marginTop: 4 }}>
                Jl. Melati Raya No. 104, Blok C2, Tebet, Jakarta Selatan, DKI Jakarta 12810. (Gerbang pagar hijau)
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 12 }}>
                <div>
                  <div style={{ fontSize: 10, color: C.textHint, letterSpacing: 0.8 }}>TANGGAL MULAI</div>
                  <div style={{ fontWeight: 700, fontSize: 13, color: C.text, marginTop: 2 }}>12 Oktober 2023</div>
                </div>
                <div>
                  <div style={{ fontSize: 10, color: C.textHint, letterSpacing: 0.8 }}>ESTIMASI SELESAI</div>
                  <div style={{ fontWeight: 700, fontSize: 13, color: C.text, marginTop: 2 }}>19 Oktober 2023</div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Rincian Pembayaran */}
        <Card style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: C.textHint, letterSpacing: 1.2, marginBottom: 14 }}>
            RINCIAN PEMBAYARAN
          </div>
          {[
            { label: 'Biaya Sewa (7 Hari)', value: 'Rp 150.000' },
            { label: 'Biaya Pengiriman & Ambil', value: 'Rp 25.000' },
            { label: 'Biaya Layanan Aplikasi', value: 'Rp 2.000' },
            { label: 'Asuransi Kerusakan', value: 'Rp 5.000' },
          ].map((row) => (
            <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: C.textSec, marginBottom: 8 }}>
              <span>{row.label}</span>
              <span>{row.value}</span>
            </div>
          ))}
          <div style={{
            display: 'flex', justifyContent: 'space-between', fontWeight: 700,
            fontSize: 15, color: C.text,
            paddingTop: 12, borderTop: `1px solid ${C.border}`, marginTop: 4, marginBottom: 12,
          }}>
            <span>Total Pembayaran</span>
            <span>Rp 182.000</span>
          </div>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            background: C.primaryLight, borderRadius: 10, padding: '10px 14px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 20 }}>💚</span>
              <span style={{ fontWeight: 600, fontSize: 14, color: C.text }}>GoPay</span>
            </div>
            <Badge label="LUNAS" color="success" />
          </div>
        </Card>

        <Btn onClick={() => navigate('/sewa-alat')} icon="🛒" style={{ marginBottom: 10 }}>Pesan Lagi</Btn>
        <Btn variant="outline" onClick={() => navigate('/home')}>Kembali ke Beranda</Btn>
      </ScrollView>
    </Screen>
  )
}