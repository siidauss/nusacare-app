import C from '../constants/colors'
import { Header, Card, Btn, Screen } from '../components/ui/index'

export default function PusatBantuan() {
  return (
    <Screen>
      <Header title="Pusat Bantuan" />
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        alignItems: 'center', padding: '40px 24px 24px',
      }}>
        <div style={{
          width: 100, height: 100, borderRadius: '50%',
          background: C.primary, display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: 44, marginBottom: 24,
        }}>💬</div>

        <h2 style={{ fontSize: 24, fontWeight: 700, color: C.primary, textAlign: 'center', marginBottom: 8 }}>
          Menghubungkan ke WhatsApp...
        </h2>
        <p style={{ color: C.textSec, textAlign: 'center', fontSize: 14, marginBottom: 32 }}>
          NU Peduli siap membantu Anda kapan saja.
        </p>

        <Card style={{ width: '100%', marginBottom: 'auto' }}>
          <div style={{
            fontSize: 10, fontWeight: 700, color: C.primary,
            letterSpacing: 1.2, marginBottom: 10,
            display: 'flex', alignItems: 'center', gap: 6,
          }}>📄 DETAIL PESAN</div>
          <div style={{
            background: C.gray100, borderRadius: 10, padding: 14,
            fontStyle: 'italic', color: C.textSec, fontSize: 14, lineHeight: 1.6,
          }}>
            "Halo Admin NU Peduli, saya butuh bantuan terkait..."
          </div>
        </Card>

        <div style={{ width: '100%', marginTop: 32 }}>
          <Btn onClick={() => window.open('https://wa.me/6281234567890', '_blank')} icon="💚">
            Buka WhatsApp Sekarang
          </Btn>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6,
            justifyContent: 'center', marginTop: 10,
            fontSize: 12, color: C.textHint,
          }}>
            ℹ️ Anda akan diarahkan ke aplikasi WhatsApp secara otomatis.
          </div>
        </div>
      </div>
    </Screen>
  )
}