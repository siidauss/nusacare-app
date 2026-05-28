import C from "../../constants/colors";
import { useNavigate } from "react-router-dom";

export const Header = ({ title, showBack = true, rightEl }) => {
  const navigate = useNavigate();
  return (
    <div
      style={{
        background: `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDark} 100%)`,
        padding: "0 16px",
        height: 56,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 100,
        flexShrink: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {showBack && (
          <button
            onClick={() => navigate(-1)}
            style={{
              background: "rgba(255,255,255,0.15)",
              border: "none",
              borderRadius: 8,
              width: 32,
              height: 32,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: C.white,
              fontSize: 18,
            }}
          >
            ←
          </button>
        )}
        <span style={{ color: C.white, fontWeight: 600, fontSize: 17 }}>
          {title}
        </span>
      </div>
      {rightEl}
    </div>
  );
};

export const Btn = ({
  children,
  onClick,
  variant = "primary",
  fullWidth = true,
  style = {},
  icon,
}) => {
  const isPrimary = variant === "primary";
  const isOutline = variant === "outline";
  return (
    <button
      onClick={onClick}
      style={{
        width: fullWidth ? "100%" : "auto",
        padding: "14px 20px",
        borderRadius: 12,
        border: isOutline ? `1.5px solid ${C.primary}` : "none",
        background: isPrimary
          ? `linear-gradient(135deg, ${C.primary} 0%, ${C.primaryDark} 100%)`
          : isOutline
            ? "transparent"
            : C.gray100,
        color: isPrimary ? C.white : isOutline ? C.primary : C.text,
        fontWeight: 600,
        fontSize: 15,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        ...style,
      }}
    >
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
};

export const Card = ({ children, style = {}, onClick }) => (
  <div
    onClick={onClick}
    style={{
      background: C.white,
      borderRadius: 16,
      border: `1px solid ${C.border}`,
      padding: "16px",
      ...style,
    }}
  >
    {children}
  </div>
);

export const Input = ({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  icon,
  style = {},
}) => (
  <div style={{ marginBottom: 16 }}>
    {label && (
      <label
        style={{
          display: "block",
          fontSize: 12,
          fontWeight: 600,
          color: C.textSec,
          marginBottom: 6,
          textTransform: "uppercase",
          letterSpacing: 0.8,
        }}
      >
        {label}
      </label>
    )}
    <div style={{ position: "relative" }}>
      {icon && (
        <span
          style={{
            position: "absolute",
            left: 12,
            top: "50%",
            transform: "translateY(-50%)",
            fontSize: 16,
          }}
        >
          {icon}
        </span>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{
          width: "100%",
          padding: icon ? "12px 12px 12px 38px" : "12px 14px",
          borderRadius: 10,
          border: `1.5px solid ${C.border}`,
          fontSize: 14,
          color: C.text,
          background: C.gray50,
          outline: "none",
          boxSizing: "border-box",
          fontFamily: "inherit",
          ...style,
        }}
      />
    </div>
  </div>
);

export const Badge = ({ label, color = "success" }) => {
  const colors = {
    success: { bg: "#E8F8F0", text: C.success },
    warning: { bg: "#FEF9E7", text: C.warning },
    danger: { bg: "#FDEDEC", text: C.danger },
    primary: { bg: C.primaryLight, text: C.primary },
    orange: { bg: "#FEF0E6", text: C.orange },
  };
  const c = colors[color] || colors.primary;
  return (
    <span
      style={{
        background: c.bg,
        color: c.text,
        borderRadius: 20,
        padding: "3px 10px",
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: 0.5,
      }}
    >
      {label}
    </span>
  );
};

export const MapPlaceholder = ({ height = 160 }) => (
  <div
    style={{
      height,
      borderRadius: 12,
      background: "linear-gradient(135deg, #C8DDD9 0%, #B0CFCB 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden",
    }}
  >
    {[...Array(6)].map((_, i) => (
      <div
        key={`h${i}`}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: `${i * 20}%`,
          height: 1,
          background: "rgba(255,255,255,0.3)",
        }}
      />
    ))}
    {[...Array(6)].map((_, i) => (
      <div
        key={`v${i}`}
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: `${i * 20}%`,
          width: 1,
          background: "rgba(255,255,255,0.3)",
        }}
      />
    ))}
    <div
      style={{
        background: C.primary,
        borderRadius: "50% 50% 50% 0",
        width: 28,
        height: 28,
        transform: "rotate(-45deg)",
        boxShadow: "0 4px 12px rgba(27,122,110,0.4)",
      }}
    />
  </div>
);

export const Screen = ({ children, style = {} }) => (
  <div
    style={{
      maxWidth: 430,
      margin: "0 auto",
      minHeight: "100vh",
      background: C.white,
      display: "flex",
      flexDirection: "column",
      position: "relative",
      overflow: "hidden",
      ...style,
    }}
  >
    {children}
  </div>
);

export const ScrollView = ({ children, style = {} }) => (
  <div
    style={{ flex: 1, overflowY: "auto", padding: "0 16px 100px", ...style }}
  >
    {children}
  </div>
);
