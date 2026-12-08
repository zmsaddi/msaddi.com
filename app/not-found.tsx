import Link from "next/link";

/**
 * Global 404 page. The root layout returns bare children (the <html>/<body>
 * tags live in app/[locale]/layout.tsx where the locale is known), so this
 * out-of-locale fallback must render its own <html>/<body> to stay valid HTML.
 * In-locale 404s are redirected to a locale by the middleware.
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
          backgroundColor: "#0D1116",
          color: "#F8FAFC",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <main>
          <p style={{ fontSize: "3rem", fontWeight: 700, margin: "0 0 0.5rem" }}>404</p>
          <h1 style={{ fontSize: "1.25rem", fontWeight: 600, margin: "0 0 1.5rem" }}>
            Page not found
          </h1>
          <Link
            href="/en"
            style={{
              display: "inline-block",
              padding: "0.75rem 1.5rem",
              borderRadius: "0.75rem",
              backgroundColor: "#007BFF",
              color: "#ffffff",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            MSADDI.EST — Home
          </Link>
        </main>
      </body>
    </html>
  );
}
