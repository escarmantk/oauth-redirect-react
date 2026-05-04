import { useEffect, useState } from "react";

export default function App() {
  const [code, setCode] = useState(null);
  const [stateParam, setStateParam] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const codeParam = query.get("code");
    const stateValue = query.get("state");
    const errorParam = query.get("error");

    const hash = new URLSearchParams(window.location.hash.substring(1));
    const token = hash.get("access_token");

    if (errorParam) {
      setError(errorParam);
      return;
    }

    if (token) {
      setAccessToken(token);
      return;
    }

    if (!codeParam) {
      setError("No authorization code or token found.");
      return;
    }

    setCode(codeParam);
    setStateParam(stateValue);
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>OAuth Result</h1>

        {error && <p style={styles.error}>{error}</p>}
        {!error && !code && !accessToken && <p>Processing...</p>}

        {code && (
          <>
            <p><strong>Authorization Code:</strong></p>
            <code style={styles.code}>{code}</code>

            <p><strong>State:</strong></p>
            <code style={styles.code}>{stateParam || "(none)"}</code>
          </>
        )}

        {accessToken && (
          <>
            <p><strong>Access Token:</strong></p>
            <code style={styles.code}>{accessToken}</code>
          </>
        )}

        <p><strong>Full URL:</strong></p>
        <code style={styles.code}>{window.location.href}</code>
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: "#0f172a",
    color: "#e2e8f0",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    background: "#1e293b",
    padding: "2rem",
    borderRadius: "12px",
    maxWidth: "600px",
    width: "90%",
    boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
  },
  code: {
    display: "block",
    background: "#020617",
    padding: "10px",
    borderRadius: "6px",
    wordBreak: "break-all",
    marginBottom: "1rem",
  },
  error: {
    color: "#f87171",
  },
};
