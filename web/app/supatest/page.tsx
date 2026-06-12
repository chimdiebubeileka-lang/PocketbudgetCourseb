"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function Page() {
  const [rows, setRows] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);

  async function runTest() {
    setLoading(true);
    try {
      const { data, error } = await supabase.from("connection_test").select("*");
      if (error) {
        setRows({ error: error.message });
      } else {
        setRows(data);
      }
    } catch (err: any) {
      setRows({ error: String(err) });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 24, color: "white" }}>
      <h2>Supabase Connection Test</h2>
      <p>Table: <code>connection_test</code></p>
      <button onClick={runTest} disabled={loading} style={{ padding: "8px 12px", marginBottom: 12 }}>
        {loading ? "Testing..." : "Run test"}
      </button>
      <pre style={{ whiteSpace: "pre-wrap", background: "rgba(0,0,0,0.3)", padding: 12 }}>
        {rows === null ? "No result yet" : JSON.stringify(rows, null, 2)}
      </pre>
    </div>
  );
}
