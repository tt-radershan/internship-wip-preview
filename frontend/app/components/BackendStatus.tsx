"use client";

import { useEffect, useState } from "react";
import { API_BASE_URL, checkHealth } from "@/lib/api";

type Status = "checking" | "online" | "offline";

export default function BackendStatus() {
  const [status, setStatus] = useState<Status>("checking");

  useEffect(() => {
    checkHealth().then((ok) => setStatus(ok ? "online" : "offline"));
  }, []);

  const label = {
    checking: "Checking backend…",
    online: "Backend online",
    offline: `Backend unreachable at ${API_BASE_URL}`,
  }[status];

  return (
    <p className={`status status-${status}`} role="status">
      {label}
    </p>
  );
}
