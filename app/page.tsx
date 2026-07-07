import { getExpectedAuthToken } from "@/lib/data";

const endpoints = [
  "GET /api/health",
  "GET /api/v1/waybills/:waybillNo",
  "GET /api/v1/waybills?keyword=&page=&per_page=",
  "GET /api/v1/skus/:skuCode/ownership?waybillNo=",
  "POST /api/v1/waybills/:waybillNo/exception-marker",
];

export default function HomePage() {
  return (
    <main style={{ padding: "40px 20px" }}>
      <section
        style={{
          maxWidth: 960,
          margin: "0 auto",
          padding: 28,
          border: "1px solid var(--line)",
          borderRadius: 28,
          background: "var(--panel)",
          backdropFilter: "blur(16px)",
          boxShadow: "0 18px 48px rgba(20, 48, 42, 0.08)",
        }}
      >
        <p style={{ margin: 0, color: "var(--accent)", fontWeight: 700, letterSpacing: "0.18em" }}>SYSTEM A</p>
        <h1 style={{ marginTop: 14, marginBottom: 10, fontSize: 42 }}>运单查询与归属校验服务</h1>
        <p style={{ maxWidth: 720, lineHeight: 1.8, color: "var(--muted)" }}>
          这是为 V3 异常运单审批系统准备的最小上游系统。它只暴露验收联调真正需要的接口，便于部署、演示和验证。
        </p>

        <div
          style={{
            marginTop: 24,
            display: "grid",
            gap: 16,
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          }}
        >
          <div style={cardStyle}>
            <h2 style={cardTitleStyle}>鉴权方式</h2>
            <p style={cardBodyStyle}>`Authorization: Bearer &lt;token&gt;`</p>
            <p style={cardBodyStyle}>默认 token: `{getExpectedAuthToken()}`</p>
          </div>
          <div style={cardStyle}>
            <h2 style={cardTitleStyle}>样例运单</h2>
            <p style={cardBodyStyle}>`WB20260706001` / `WB20260706002` / `WB20260706003`</p>
          </div>
          <div style={cardStyle}>
            <h2 style={cardTitleStyle}>用途</h2>
            <p style={cardBodyStyle}>提供系统A地址，支撑 system B 的实时校验与联调截图。</p>
          </div>
        </div>

        <div style={{ marginTop: 28, padding: 20, borderRadius: 20, background: "var(--accent-soft)" }}>
          <h2 style={{ marginTop: 0 }}>开放接口</h2>
          <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.9 }}>
            {endpoints.map((endpoint) => (
              <li key={endpoint}>
                <code>{endpoint}</code>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

const cardStyle: React.CSSProperties = {
  padding: 18,
  borderRadius: 20,
  border: "1px solid var(--line)",
  background: "rgba(255, 255, 255, 0.9)",
};

const cardTitleStyle: React.CSSProperties = {
  marginTop: 0,
  marginBottom: 10,
  fontSize: 18,
};

const cardBodyStyle: React.CSSProperties = {
  margin: "8px 0 0",
  color: "var(--muted)",
  lineHeight: 1.7,
};
