import { BrowserRouter, Routes, Route } from 'react-router-dom'
import SplashScreen from './pages/SplashScreen'
import Home from './pages/Home'
import PusatBantuan from './pages/PusatBantuan'
import GawatDarurat from './pages/GawatDarurat'
import LayananJenazah from './pages/LayananJenazah'
import AntarJemput from './pages/AntarJemput'
import SewaAlat from './pages/SewaAlat'
import PesananBerhasil from './pages/PesananBerhasil'
import Riwayat from './pages/Riwayat'
import MetodePembayaran from './pages/MetodePembayaran'
import PembayaranBerhasil from './pages/PembayaranBerhasil'
import RincianPesanan from './pages/RincianPesanan'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/home" element={<Home />} />
        <Route path="/pusat-bantuan" element={<PusatBantuan />} />
        <Route path="/gawat-darurat" element={<GawatDarurat />} />
        <Route path="/layanan-jenazah" element={<LayananJenazah />} />
        <Route path="/antar-jemput" element={<AntarJemput />} />
        <Route path="/sewa-alat" element={<SewaAlat />} />
        <Route path="/pesanan-berhasil" element={<PesananBerhasil />} />
        <Route path="/riwayat" element={<Riwayat />} />
        <Route path="/metode-pembayaran" element={<MetodePembayaran />} />
        <Route path="/pembayaran-berhasil" element={<PembayaranBerhasil />} />
        <Route path="/rincian-pesanan" element={<RincianPesanan />} />
      </Routes>
    </BrowserRouter>
  )
}