import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import C from '../constants/colors'
import { Card, Input, Btn, Badge, Screen } from '../components/ui/index'

export default function Home() {
  const navigate = useNavigate()
  const [phone, setPhone] = useState('')

  const services = [
    { icon: '🚨', title: 'Ambulans Gawat Darurat', desc: 'Respon cepat medis 24 jam', highlight: true, path: '/gawat-darurat' },
    { icon: '⛪', title: 'Layanan Jenazah', desc: 'Fasilitas pemulasaran & pengantaran', highlight: false, path: '/layanan-jenazah' },
    { icon: '🚐', title: 'Antar Jemput Pasien', desc: 'Transportasi aman menuju RS', highlight: false, path: '/antar-jemput' },
    { icon: '♿', title: 'Sewa Alat Medis', desc: 'Kursi roda, oksigen & bed', highlight: false, path: '/sewa-alat' },
  ]

  const recentOrders = [
    { title: 'Ambulans Gawat Darurat', loc: 'RS. Sardjito', time: '15 Okt 2023, 14:30 WIB', status: 'SELESAI', statusColor: 'success' },
    { title: 'Sewa Kursi Roda', loc: 'RS. Medika', time: '17 Okt 2023, 09:15 WIB', status: 'AKTIF', statusColor: 'orange' },
  ]

  return (
    <Screen style={{ background: C.gray50 }}>
      {/* Navbar */}
      <div style={{
        background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDark} 100%)`,
        padding: '0 16px', height: 56, display: 'flex',
        alignItems: 'center', justifyContent: 'space-between', flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ fontSize: 28 }}>🚑</div>
          <span style={{ color: C.white, fontWeight: 700, fontSize: 18 }}>Nusa Care</span>
        </div>
        <button onClick={() => navigate('/pusat-bantuan')} style={{
          background: 'rgba(255,255,255,0.15)', border: 'none',
          borderRadius: 20, padding: '6px 14px', color: C.white,
          cursor: 'pointer', fontSize: 20,
        }}>💬</button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 20 }}>
        {/* Hero Banner */}
        <div style={{
          background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDark} 100%)`,
          padding: '24px 20px 28px', borderRadius: '0 0 24px 24px',
        }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: C.white, lineHeight: 1.3 }}>
            BERKHIDMAT UNTUK<br />KEMANUSIAAN<br />UNIVERSAL
          </div>
          <div style={{ width: 40, height: 3, background: 'rgba(255,255,255,0.5)', borderRadius: 2, marginTop: 12 }} />
        </div>

        <div style={{ padding: '0 16px' }}>
          {/* Welcome */}
          <p style={{ color: C.textSec, fontSize: 14, lineHeight: 1.6, marginTop: 16 }}>
            Selamat Datang di aplikasi <strong>NUSA CARE</strong>. Solusi cepat dan terpercaya untuk layanan Ambulans dan Medis anda
          </p>

          {/* Services */}
          <div style={{ marginTop: 8 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.primary, letterSpacing: 1.5, marginBottom: 4 }}>
              LAYANAN KAMI
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 700, color: C.text, margin: '0 0 16px' }}>
              Solusi Kesehatan Utama
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {services.map((s) => (
                <div key={s.path} onClick={() => navigate(s.path)} style={{
                  background: s.highlight ? C.primary : C.white,
                  borderRadius: 16, padding: 16,
                  border: `1px solid ${s.highlight ? C.primary : C.border}`,
                  cursor: 'pointer',
                }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: s.highlight ? 'rgba(255,255,255,0.2)' : C.primaryLight,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 22, marginBottom: 10,
                  }}>{s.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: 13, color: s.highlight ? C.white : C.text, marginBottom: 4 }}>
                    {s.title}
                  </div>
                  <div style={{ fontSize: 11, color: s.highlight ? 'rgba(255,255,255,0.75)' : C.textSec }}>
                    {s.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Track Order */}
          <div style={{ marginTop: 24 }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: C.text, marginBottom: 12 }}>Lacak Pesanan</h2>
            <Card>
              <div style={{ fontSize: 10, fontWeight: 700, color: C.textHint, letterSpacing: 1.2, marginBottom: 8 }}>
                NOMOR TELEPON
              </div>
              <Input
                placeholder="Masukkan nomor telepon yang digunakan"
                value={phone} onChange={(e) => setPhone(e.target.value)} icon="📞"
              />
              <Btn onClick={() => navigate('/riwayat')} icon="🔍">Cari Riwayat</Btn>
            </Card>
          </div>

          {/* Recent Orders */}
          <div style={{ marginTop: 24 }}>
            {recentOrders.map((o, i) => (
              <div key={i} onClick={() => navigate('/rincian-pesanan')} style={{
                padding: '14px 0',
                borderBottom: i < recentOrders.length - 1 ? `1px solid ${C.border}` : 'none',
                cursor: 'pointer', display: 'flex',
                justifyContent: 'space-between', alignItems: 'flex-start',
              }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15, color: C.text }}>{o.title}</div>
                  <div style={{ fontSize: 12, color: C.textSec, marginTop: 2 }}>{o.loc}</div>
                  <div style={{ fontSize: 12, color: C.textHint, marginTop: 2 }}>{o.time}</div>
                </div>
                <Badge label={o.status} color={o.statusColor} />
              </div>
            ))}
          </div>

          {/* Footer */}
          <div style={{ marginTop: 24, padding: '16px 0', borderTop: `1px solid ${C.border}`, textAlign: 'center' }}>
            <div style={{ fontSize: 20, marginBottom: 8 }}>🏢🏛️🏥💊🚑🌙</div>
            <div style={{ fontSize: 11, color: C.textHint }}>
              Copyright © 2026 · All right reserved by BKA-NU
            </div>
          </div>
        </div>
      </div>
    </Screen>
  )
}