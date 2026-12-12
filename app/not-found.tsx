import Link from "next/link";

/**
 * Out-of-locale root 404 fallback — styled in the architectural steel/charcoal
 * palette so even bare asset/non-locale 404 paths match MSADDI.EST's identity.
 */
export default function NotFound() {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F4F5F7",
          color: "#16191D",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <main
          style={{
            maxWidth: "28rem",
            width: "100%",
            backgroundColor: "#FFFFFF",
            border: "1px solid #E3E6EA",
            borderRadius: "10px",
            padding: "2.5rem 2rem",
            boxShadow: "0 8px 24px -12px rgba(22, 25, 29, 0.12)",
          }}
        >
          <p
            style={{
              fontSize: "0.75rem",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#4E5B68",
              margin: "0 0 0.5rem",
            }}
          >
            MSADDI.EST · ERROR
          </p>
          <p
            style={{
              fontSize: "3.25rem",
              fontWeight: 700,
              fontFamily: "ui-monospace, SFMono-Regular, monospace",
              color: "#4E5B68",
              margin: "0 0 0.5rem",
            }}
          >
            404
          </p>
          <h1 style={{ fontSize: "1.375rem", fontWeight: 800, margin: "0 0 1.5rem" }}>
            Page not found
          </h1>
          <Link
            href="/ar"
            style={{
              display: "inline-block",
              padding: "0.75rem 1.5rem",
              borderRadius: "4px",
              backgroundColor: "#16191D",
              color: "#FFFFFF",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "0.875rem",
            }}
          >
            MSADDI.EST — الرئيسية / Home
          </Link>
        </main>
      </body>
    </html>
  );
}
