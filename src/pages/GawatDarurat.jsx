import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import C from '../constants/colors'
import { Header, Card, Input, Btn, MapPlaceholder, Screen, ScrollView } from '../components/ui/index'
import ModalAksi from '../components/modals/ModalAksi'
import ModalFormulirTanggal from '../components/modals/ModalFormulirTanggal'

export default function GawatDarurat() {
  const navigate = useNavigate()
  const [aksi, setAksi] = useState('Bencana')
  const [showAksiModal, setShowAksiModal] = useState(false)
  const [showDateModal, setShowDateModal] = useState(false)
  const [form, setForm] = useState({
    nama: '', email: '', umur: '', disabilitas: '', riwayatSakit: '',
    jenisKelamin: '', rsKlinik: '', alamatJemput: '', waktuJemput: '',
    waktuAntar: '', tanggal: '', pengantar: '', detail: '',
  })
  const upd = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  return (
    <Screen style={{ background: C.gray50 }}>
      <Header title="Ambulans Gawat Darurat" />
      <ScrollView>
        <div style={{
          background: C.primaryLight, borderRadius: 8,
          padding: '6px 12px', display: 'inline-block',
          marginTop: 16, marginBottom: 12,
        }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: C.primary, letterSpacing: 1.5 }}>
            EMERGENCY RESPONSE
          </span>
        </div>

        <h1 style={{ fontSize: 26, fontWeight: 800, color: C.text, lineHeight: 1.2, marginBottom: 4 }}>
          Formulir Pelaporan
        </h1>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: C.primary, marginBottom: 8 }}>
          Layanan Ambulans
        </h2>
        <p style={{ fontSize: 13, color: C.textSec, lineHeight: 1.6, marginBottom: 20 }}>
          Isi data pasien atau korban serta detail kejadian untuk membantu tim kami memberikan penanganan yang cepat dan tepat
        </p>

        {/* Form Data Pasien */}
        <Card style={{ marginBottom: 12 }}>
          {/* Aksi Dropdown */}
          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: C.textSec, marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.8 }}>
              AKSI
            </label>
            <div onClick={() => setShowAksiModal(true)} style={{
              padding: '12px 14px', borderRadius: 10,
              border: `1.5px solid ${C.border}`, background: C.gray50,
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', cursor: 'pointer', fontSize: 14, color: C.text,
            }}>
              <span>{aksi}</span>
              <span style={{ color: C.textHint }}>▼</span>
            </div>
          </div>
          <Input label="NAMA LENGKAP" placeholder="Jawaban Anda" value={form.nama} onChange={upd('nama')} />
          <Input label="EMAIL" placeholder="Jawaban Anda" type="email" value={form.email} onChange={upd('email')} />
          <Input label="UMUR" placeholder="Jawaban Anda" value={form.umur} onChange={upd('umur')} />
          <Input label="DISABILITAS ✅" placeholder="Jawaban Anda" value={form.disabilitas} onChange={upd('disabilitas')} />
          <Input label="RIWAYAT SAKIT" placeholder="Jawaban Anda" value={form.riwayatSakit} onChange={upd('riwayatSakit')} />
          <Input label="JENIS KELAMIN" placeholder="Jawaban Anda" value={form.jenisKelamin} onChange={upd('jenisKelamin')} />
        </Card>

        {/* Lokasi */}
        <Card style={{ marginBottom: 12 }}>
          <Input label="NAMA RUMAH SAKIT/KLINIK/PUSKESMAS TUJUAN" placeholder="Tuliskan Alamat Lengkap" value={form.rsKlinik} onChange={upd('rsKlinik')} />
          <Input label="ALAMAT PENJEMPUTAN" placeholder="Cari atau masukkan alamat lengkap" icon="📍" value={form.alamatJemput} onChange={upd('alamatJemput')} />
          <MapPlaceholder />
          <div style={{ textAlign: 'right', marginTop: 6, fontSize: 12, color: C.primary, fontWeight: 600, cursor: 'pointer' }}>
            PILIH DI PETA
          </div>
        </Card>

        {/* Waktu & Tanggal */}
        <Card style={{ marginBottom: 12 }}>
          <Input label="WAKTU JEMPUT" placeholder="Jawaban Anda" value={form.waktuJemput} onChange={upd('waktuJemput')} />
          <Input label="WAKTU ANTAR" placeholder="Jawaban Anda" value={form.waktuAntar} onChange={upd('waktuAntar')} />

          {/* Date Picker */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: C.textSec, marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.8 }}>
              TANGGAL
            </label>
            <div onClick={() => setShowDateModal(true)} style={{
              padding: '12px 14px', borderRadius: 10,
              border: `1.5px solid ${C.border}`, background: C.gray50,
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', cursor: 'pointer', fontSize: 14,
              color: form.tanggal ? C.text : C.textHint,
            }}>
              <span>{form.tanggal || 'dd/mm/yyyy'}</span>
              <span>📅</span>
            </div>
          </div>

          <Input label="PENGANTAR" placeholder="Contoh: Axxx (Anak)" value={form.pengantar} onChange={upd('pengantar')} />

          {/* Textarea */}
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: C.textSec, marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.8 }}>
              DETAIL KEJADIAN (OPSIONAL)
            </label>
            <textarea
              placeholder="Ceritakan kronologi kejadian secara lengkap..."
              value={form.detail} onChange={upd('detail')} rows={4}
              style={{
                width: '100%', padding: '12px 14px', borderRadius: 10,
                border: `1.5px solid ${C.border}`, fontSize: 14, color: C.text,
                background: C.gray50, outline: 'none', resize: 'none',
                boxSizing: 'border-box', fontFamily: 'inherit',
              }}
            />
          </div>
        </Card>

        {/* Upload Foto */}
        <Card style={{ marginBottom: 12 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: C.textSec, marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            UNGGAH FOTO
          </label>
          <div style={{
            background: C.gray100, borderRadius: 12, padding: '24px 16px',
            textAlign: 'center', border: `2px dashed ${C.border}`,
          }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>📷</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: C.textSec }}>
              Klik untuk ambil foto bukti kejadian
            </div>
            <div style={{ fontSize: 11, color: C.textHint, marginTop: 4 }}>
              Maksimum 5MB, format JPG/PNG
            </div>
          </div>
        </Card>

        {/* Warning */}
        <div style={{
          background: '#FEF9E7', borderRadius: 12, padding: 14,
          display: 'flex', gap: 10, marginBottom: 20,
          border: '1px solid #F9E79F',
        }}>
          <span style={{ fontSize: 20 }}>⚠️</span>
          <div style={{ fontSize: 12, color: C.textSec, lineHeight: 1.6 }}>
            <strong>Peringatan Penyalahgunaan:</strong> Laporan palsu akan ditindaklanjuti secara hukum sesuai dengan ketentuan yang berlaku di wilayah hukum Republik Indonesia.
          </div>
        </div>

        <Btn onClick={() => navigate('/pesanan-berhasil')} icon="➤">Lapor Sekarang</Btn>
      </ScrollView>

      <ModalAksi open={showAksiModal} onClose={() => setShowAksiModal(false)} selected={aksi} onSelect={(v) => { setAksi(v); setShowAksiModal(false) }} />
      <ModalFormulirTanggal open={showDateModal} onClose={() => setShowDateModal(false)} onSelect={(d) => { setForm((f) => ({ ...f, tanggal: d })); setShowDateModal(false) }} />
    </Screen>
  )
}