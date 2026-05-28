import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import C from '../constants/colors'
import { Header, Card, Badge, Screen, ScrollView } from '../components/ui/index'

export default function Riwayat() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('Semua')
  const tabs = ['Semua', 'Aktif', 'Selesai']

  const orders = [
    { icon: '✳️', title: 'Ambulance Gawat Darurat', loc: 'RS. Sardjito, Yogyakarta', date: '24 Okt 2023 • 08:45', id: 'NC-882193', price: 'Rp 450.000', status: 'Aktif', statusColor: 'orange' },
    { icon: '♿', title: 'Antar Jemput Pasien', loc: 'Laboratorium Prodia', date: '22 Okt 2023 • 10:30', id: 'NC-882144', price: 'Rp 825.000', status: 'Selesai', statusColor: 'success' },
    { icon: '🦽', title: 'Sewa Alat Medis', loc: 'RS. Bethesda, Yogyakarta', date: '20 Okt 2023 • 14:15', id: 'NC-882012', price: 'Rp 120.000', status: 'Selesai', statusColor: 'success' },
    { icon: '🏥', title: 'Layanan Jenazah', loc: 'RS. Panti Rapih', date: '15 Okt 2023 • 09:00', id: 'NC-881900', price: 'Rp 250.000', status: 'Selesai', statusColor: 'success' },
  ]

  const filtered = activeTab === 'Semua' ? orders : orders.filter((o) => o.status === activeTab)

  return (
    <Screen style={{ background: C.gray50 }}>
      <Header title="Riwayat" />

      {/* Tabs */}
      <div style={{
        display: 'flex', gap: 8, padding: '12px 16px',
        background: C.white, borderBottom: `1px solid ${C.border}`, flexShrink: 0,
      }}>
        {tabs.map((t) => (
          <button key={t} onClick={() => setActiveTab(t)} style={{
            flex: 1, padding: '8px 0', borderRadius: 20, border: 'none',
            background: activeTab === t ? C.primary : C.gray100,
            color: activeTab === t ? C.white : C.textSec,
            fontWeight: 600, fontSize: 13, cursor: 'pointer',
          }}>{t}</button>
        ))}
      </div>

      <ScrollView>
        <div style={{ marginTop: 12 }}>
          {filtered.map((o, i) => (
            <Card key={i} style={{ marginBottom: 10, cursor: 'pointer' }} onClick={() => navigate('/rincian-pesanan')}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: C.primaryLight,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 20, flexShrink: 0,
                  }}>{o.icon}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: C.text }}>{o.title}</div>
                    <div style={{ fontSize: 12, color: C.textSec, marginTop: 2 }}>📍 {o.loc}</div>
                  </div>
                </div>
                <Badge label={o.status} color={o.statusColor} />
              </div>
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                borderTop: `1px solid ${C.border}`, paddingTop: 10,
              }}>
                <div>
                  <div style={{ fontSize: 12, color: C.textHint }}>{o.date}</div>
                  <div style={{ fontSize: 11, color: C.textHint }}>ID: {o.id}</div>
                </div>
                <div style={{ fontWeight: 700, fontSize: 15, color: C.text }}>{o.price}</div>
              </div>
            </Card>
          ))}
        </div>
      </ScrollView>
    </Screen>
  )
}