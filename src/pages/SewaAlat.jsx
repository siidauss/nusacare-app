import { useState } from "react";
import { useNavigate } from "react-router-dom";
import C from "../constants/colors";
import {
  Header,
  Card,
  Input,
  Btn,
  MapPlaceholder,
  Screen,
  ScrollView,
} from "../components/ui/index";
import ModalBatasSewa from "../components/modals/ModalBatasSewa";

export default function SewaAlat() {
  const navigate = useNavigate();
  const [selectedItems, setSelectedItems] = useState([]);
  const [durasiType, setDurasiType] = useState("harian");
  const [showBatasSewa, setShowBatasSewa] = useState(false);

  const items = [
    {
      id: 1,
      emoji: "♿",
      name: "Kursi Roda Standard",
      desc: "Kursi roda lipat dengan kerangka baja yang kokoh dan nyaman untuk mobilitas harian.",
      price: 15000,
      status: "Tersedia",
      statusColor: C.success,
    },
    {
      id: 2,
      emoji: "🫁",
      name: "Tabung Oksigen 1m³",
      desc: "Paket lengkap tabung oksigen, regulator, dan trolley untuk kebutuhan pernapasan...",
      price: 25000,
      status: "Tersedia",
      statusColor: C.success,
    },
    {
      id: 3,
      emoji: "🛏️",
      name: "Bed Pasien Manual 2 Crank",
      desc: "Tempat tidur pasien dengan 2 tuas pengaturan (kepala & kaki) untuk kenyamanan pemulihan di rumah.",
      price: 50000,
      status: "Stok Terbatas",
      statusColor: C.warning,
    },
  ];

  const toggle = (id) =>
    setSelectedItems((s) =>
      s.includes(id) ? s.filter((x) => x !== id) : [...s, id],
    );

  const total = selectedItems.reduce((acc, id) => {
    const item = items.find((i) => i.id === id);
    return acc + (item ? item.price * 3 : 0);
  }, 0);

  return (
    <Screen style={{ background: C.gray50 }}>
      <Header title="Sewa Alat Medis" />
      <ScrollView>
        {/* Banner */}
        <div
          style={{
            background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryMid} 100%)`,
            borderRadius: 12,
            padding: "14px 16px",
            marginTop: 16,
            marginBottom: 16,
          }}
        >
          <div style={{ color: C.white, fontWeight: 700, fontSize: 15 }}>
            Layanan Alat Kesehatan
          </div>
          <div
            style={{
              color: "rgba(255,255,255,0.8)",
              fontSize: 12,
              marginTop: 4,
            }}
          >
            Penyewaan alat medis terpercaya untuk keluarga tercinta dengan
            proses cepat dan mudah.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <div style={{ fontWeight: 700, fontSize: 16, color: C.text }}>
            Katalog Alat
          </div>
          <div style={{ fontSize: 12, color: C.textSec }}>
            {items.length} Alat Tersedia
          </div>
        </div>

        {/* Katalog */}
        {items.map((item) => (
          <Card
            key={item.id}
            style={{
              marginBottom: 12,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                background:
                  item.statusColor === C.success ? "#E8F8F0" : "#FEF9E7",
                color: item.statusColor,
                borderRadius: 6,
                padding: "3px 10px",
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              {item.status}
            </div>
            <div
              style={{
                height: 100,
                background: C.gray100,
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 50,
                marginBottom: 12,
              }}
            >
              {item.emoji}
            </div>
            <div style={{ fontWeight: 700, fontSize: 15, color: C.text }}>
              {item.name}
            </div>
            <div
              style={{
                fontSize: 12,
                color: C.textSec,
                margin: "4px 0 8px",
                lineHeight: 1.5,
              }}
            >
              {item.desc}
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div style={{ fontSize: 11, color: C.textHint }}>
                  Mulai dari
                </div>
                <div
                  style={{ fontWeight: 700, color: C.primary, fontSize: 14 }}
                >
                  Rp {item.price.toLocaleString("id-ID")}/hari
                </div>
              </div>
              <button
                onClick={() => {
                  toggle(item.id);
                  if (!selectedItems.includes(item.id)) setShowBatasSewa(true);
                }}
                style={{
                  background: selectedItems.includes(item.id)
                    ? C.primary
                    : "transparent",
                  border: `1.5px solid ${C.primary}`,
                  borderRadius: 8,
                  padding: "8px 20px",
                  color: selectedItems.includes(item.id) ? C.white : C.primary,
                  fontWeight: 600,
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                {selectedItems.includes(item.id) ? "✓ Dipilih" : "Pilih"}
              </button>
            </div>
          </Card>
        ))}

        {/* Konfigurasi */}
        <Card style={{ marginBottom: 12 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontWeight: 700,
              fontSize: 15,
              color: C.text,
              marginBottom: 14,
            }}
          >
            ⚙️ Konfigurasi Penyewaan
          </div>
          <div
            style={{
              fontSize: 12,
              color: C.textSec,
              marginBottom: 10,
              fontWeight: 600,
            }}
          >
            Durasi Sewa
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
              marginBottom: 14,
            }}
          >
            {[
              { key: "harian", label: "Harian", sub: "Minimal 3 hari" },
              { key: "mingguan", label: "Mingguan", sub: "Lebih hemat 15%" },
            ].map((d) => (
              <div
                key={d.key}
                onClick={() => setDurasiType(d.key)}
                style={{
                  border: `2px solid ${durasiType === d.key ? C.primary : C.border}`,
                  borderRadius: 10,
                  padding: "10px 12px",
                  cursor: "pointer",
                  background: durasiType === d.key ? C.primaryLight : C.white,
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 13,
                    color: durasiType === d.key ? C.primary : C.text,
                  }}
                >
                  {d.label}
                </div>
                <div style={{ fontSize: 11, color: C.textSec }}>{d.sub}</div>
              </div>
            ))}
          </div>
          <Input
            label="Alamat Pengiriman"
            placeholder="Masukkan alamat lengkap tujuan pengiriman"
            icon="📍"
          />
          <div
            style={{
              fontSize: 12,
              color: C.primary,
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            📍 Gunakan Lokasi Saat Ini
          </div>
          <div style={{ marginTop: 10 }}>
            <MapPlaceholder height={100} />
          </div>
        </Card>

        {/* Total */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <div style={{ fontSize: 14, color: C.textSec, fontWeight: 600 }}>
            Total Biaya
          </div>
          <div style={{ fontSize: 20, fontWeight: 800, color: C.text }}>
            Rp {total.toLocaleString("id-ID")}
          </div>
        </div>

        {/* Metode Pembayaran */}
        <Card
          style={{ marginBottom: 16, cursor: "pointer" }}
          onClick={() => navigate("/metode-pembayaran")}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 4,
            }}
          >
            <span style={{ fontSize: 16 }}>💳</span>
            <span style={{ fontWeight: 700, fontSize: 14, color: C.text }}>
              Metode Pembayaran
            </span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 20 }}>💰</span>
              <span style={{ fontSize: 13, color: C.textSec }}>
                Metode saat ini
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 12, color: C.textSec }}>
                Pilih Metode Pembayaran
              </span>
              <span style={{ color: C.textHint }}>›</span>
            </div>
          </div>
        </Card>

        <Btn onClick={() => navigate("/pesanan-berhasil")} icon="🛒">
          Sewa Alat Sekarang
        </Btn>
        <div
          style={{
            textAlign: "center",
            fontSize: 11,
            color: C.textHint,
            marginTop: 8,
          }}
        >
          Dengan menekan tombol, Anda menyetujui syarat dan ketentuan penyewaan
          alat medis di NU Peduli.
        </div>
      </ScrollView>

      <ModalBatasSewa
        open={showBatasSewa}
        onClose={() => setShowBatasSewa(false)}
        onConfirm={() => setShowBatasSewa(false)}
      />
    </Screen>
  );
}
