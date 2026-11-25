import { ImageResponse } from "next/og";

export const alt = "Act Sistemas | Consultoria ERP TOTVS® Protheus e Integrações";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          backgroundColor: "#08070d",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(245, 160, 0, 0.18) 0%, transparent 40%), radial-gradient(circle at 15% 85%, rgba(56, 36, 79, 0.7) 0%, transparent 50%)",
          padding: "64px 80px",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        {/* Top Header / Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "46px",
              height: "46px",
              borderRadius: "12px",
              backgroundColor: "#f5a000",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 900,
              color: "#08070d",
            }}
          >
            A
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: "26px",
                fontWeight: 800,
                color: "#f5f3ff",
                letterSpacing: "-0.5px",
              }}
            >
              ACT SISTEMAS
            </span>
            <span
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#f5a000",
                letterSpacing: "1px",
                textTransform: "uppercase",
              }}
            >
              Tecnologia & Consultoria ERP
            </span>
          </div>
        </div>

        {/* Central Content */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "980px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 14px",
              borderRadius: "9999px",
              backgroundColor: "rgba(27, 16, 45, 0.8)",
              border: "1px solid rgba(245, 160, 0, 0.5)",
              color: "#f5a000",
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "0.5px",
              alignSelf: "flex-start",
            }}
          >
            CONSULTORIA ESPECIALIZADA
          </div>
          <h1
            style={{
              fontSize: "52px",
              fontWeight: 800,
              lineHeight: 1.15,
              color: "#ffffff",
              margin: 0,
              letterSpacing: "-1.5px",
            }}
          >
            Consultoria Especializada em ERP{" "}
            <span style={{ color: "#f5a000" }}>TOTVS® Protheus</span>
          </h1>
          <p
            style={{
              fontSize: "23px",
              lineHeight: 1.4,
              color: "#b8a5d6",
              margin: 0,
            }}
          >
            Integrações de Alta Performance, Fábrica de Software ADVPL/TLPP e Dashboards Power BI.
          </p>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            width: "100%",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(56, 36, 79, 0.8)",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {["Integração de APIs", "Fábrica ADVPL / TLPP", "Power BI"].map((tag) => (
              <div
                key={tag}
                style={{
                  padding: "8px 18px",
                  borderRadius: "9999px",
                  backgroundColor: "#1b102d",
                  border: "1px solid #38244f",
                  color: "#f5f3ff",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                {tag}
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              color: "#f5a000",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            actsis.com.br
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
