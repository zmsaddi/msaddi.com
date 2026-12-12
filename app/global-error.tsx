"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global Application Error:", {
      message: error.message,
      digest: error.digest,
      timestamp: new Date().toISOString(),
    });
  }, [error]);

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
            MSADDI.EST
          </p>
          <h1 style={{ fontSize: "1.375rem", fontWeight: 800, margin: "0 0 0.75rem" }}>
            Unexpected application error
          </h1>
          <p style={{ color: "#565D65", fontSize: "0.9375rem", margin: "0 0 1.5rem" }}>
            Please refresh the page or return to the homepage.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              padding: "0.75rem 1.5rem",
              borderRadius: "4px",
              border: "none",
              backgroundColor: "#16191D",
              color: "#FFFFFF",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Try Again
          </button>
        </main>
      </body>
    </html>
  );
}
