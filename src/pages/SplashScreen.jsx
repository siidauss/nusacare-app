import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Screen } from "../components/ui/index";

export default function SplashScreen() {
  const navigate = useNavigate();
  useEffect(() => {
    const t = setTimeout(() => navigate("/home"), 4000);
    return () => clearTimeout(t);
  }, []);

  return (
    <Screen
      style={{
        background:
          "radial-gradient(ellipse at 50% 40%, #EAFFFE 0%, #A2FFF1 35%, #A6E7DE 65%, #7EC8BF 100%)",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Overlay + Blur */}
      <div
        style={{
          position: "absolute",
          width: 384,
          height: 384,
          borderRadius: "50%",
          background: "rgba(63,167,150,0.21)",
          filter: "blur(40px)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
        }}
      />

      {/* Logo */}
      <img
        src="/LogoNusaCare.png"
        alt="Nusa Care Logo"
        style={{
          width: 243,
          height: 304,
          objectFit: "contain",
          position: "relative",
          zIndex: 1,
        }}
      />

      {/* Center Content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 4,
          position: "relative",
          zIndex: 1,
          marginTop: 8,
        }}
      >
        {/* Nusa Care */}
        <div
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 48,
            fontWeight: 800,
            lineHeight: "48px",
            letterSpacing: "-2.4px",
            color: "#008B64",
            width: 226,
            textAlign: "center",
          }}
        >
          Nusa Care
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 14,
            fontWeight: 500,
            lineHeight: "20px",
            letterSpacing: "2.8px",
            color: "#3E4A3E",
            textAlign: "center",
            marginTop: 4,
          }}
        >
          NAHDLATUL ULAMA SMART
          <br />
          AMBULANCE CARE
        </div>
      </div>

      {/* Bottom Attribution */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          width: "100%",
          zIndex: 1,
        }}
      >
        {/* Dots */}
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: i === 1 ? 20 : 8,
                height: 8,
                borderRadius: 4,
                background: i === 1 ? "#008B64" : "rgba(0,139,100,0.3)",
              }}
            />
          ))}
        </div>

        {/* Powered */}
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 12,
            fontWeight: 600,
            lineHeight: "16px",
            letterSpacing: "1.2px",
            color: "#3E4A3E",
          }}
        >
          POWERED BKA-NU
        </div>
      </div>
    </Screen>
  );
}
