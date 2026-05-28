import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import C from '../constants/colors'
import { Header, Card, Btn, Screen, ScrollView } from '../components/ui/index'

export default function MetodePembayaran() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState('gopay')

  const sections = [
    {
      title: 'E-Wallet', icon: '💳',
      items: [
        { id: 'gopay', label: 'GoPay', sub: 'Saldo: Rp 1.250.000', emoji: '💚' },
        { id: 'ovo', label: 'OVO', sub: 'Terhubung otomatis', emoji: '🟣' },
        { id: 'dana', label: 'Dana', sub: 'Bayar via aplikasi Dana', emoji: '🔵' },
      ],
    },
    {
      title: 'Transfer Bank', icon: '🏦',
      items: [
        { id: 'bca', label: 'BCA Virtual Account', sub: '', badge: 'BCA' },
        { id: 'bni', label: 'BNI Virtual Account', sub: '', badge: 'BNI' },
        { id: 'mandiri', label: 'Mandiri Virtual Account', sub: '', badge: 'MDR' },
      ],
    },
    {
      title: 'Metode Lainnya', icon: '💰',
      items: [
        { id: 'tunai', label: 'Tunai', sub: 'Bayar langsung di tempat', emoji: '💵' },
      ],
    },
  ]

  return (
    <Screen style={{ background: C.gray50 }}>
      <Header title="Metode Pembayaran" />
      <ScrollView>
        <p style={{ fontSize: 15, fontWeight: 600, color: C.text, marginTop: 16, marginBottom: 12 }}>
          Pilih Metode Pembayaran
        </p>

        {sections.map((sec) => (
          <div key={sec.title} style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontSize: 13, fontWeight: 700, color: C.textSec }}>
              {sec.icon} {sec.title}
            </div>
            <Card style={{ padding: 0, overflow: 'hidden' }}>
              {sec.items.map((item, i) => (
                <div key={item.id} onClick={() => setSelected(item.id)} style={{
                  display: 'flex', alignItems: 'center', padding: '14px 16px',
                  borderBottom: i < sec.items.length - 1 ? `1px solid ${C.border}` : 'none',
                  cursor: 'pointer',
                  background: selected === item.id ? C.primaryLight : C.white,
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10, background: C.gray100,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: item.badge ? 10 : 20, fontWeight: item.badge ? 700 : 400,
                    color: item.badge ? C.primary : 'inherit', flexShrink: 0,
                  }}>{item.badge || item.emoji}</div>
                  <div style={{ flex: 1, marginLeft: 12 }}>
                    <div style={{ fontWeight: 600, fontSize: 14, color: C.text }}>{item.label}</div>
                    {item.sub && <div style={{ fontSize: 12, color: C.textSec, marginTop: 2 }}>{item.sub}</div>}
                  </div>
                  <div style={{
                    width: 22, height: 22, borderRadius: '50%',
                    border: `2px solid ${selected === item.id ? C.primary : C.border}`,
                    background: selected === item.id ? C.primary : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    {selected === item.id && <div style={{ width: 8, height: 8, borderRadius: '50%', background: C.white }} />}
                  </div>
                </div>
              ))}
            </Card>
          </div>
        ))}

        <Btn onClick={() => navigate('/pembayaran-berhasil')}>Konfirmasi Pembayaran</Btn>
      </ScrollView>
    </Screen>
  )
}