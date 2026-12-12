import { useCallback, useEffect, useState } from "react";

import {
  Wifi,
  WifiOff,
  RefreshCw,
} from "lucide-react";

import { checkBackendHealth } from "../services/api";

function Header({ activePage }) {
  const [backendStatus, setBackendStatus] = useState("checking");
  const [backendModel, setBackendModel] = useState("");

  const verifyBackend = useCallback(() => {
    setBackendStatus("checking");
    checkBackendHealth()
      .then((res) => {
        setBackendStatus("connected");
        setBackendModel(res?.model || "");
      })
      .catch(() => {
        setBackendStatus("disconnected");
        setBackendModel("");
      });
  }, []);

  useEffect(() => {
    verifyBackend();
  }, [verifyBackend]);

  return (
    <header className="header">
      <div>
        <h2>{activePage}</h2>
        <p>Welcome to your academic overview.</p>
      </div>

      <div className="header-right">
        <button
          type="button"
          className={`connection-status ${backendStatus}`}
          onClick={verifyBackend}
          title="Click to re-check Flask backend connection"
        >
          {backendStatus === "connected" ? (
            <Wifi size={15} />
          ) : backendStatus === "checking" ? (
            <RefreshCw size={15} className="spin" />
          ) : (
            <WifiOff size={15} />
          )}

          <span>
            {backendStatus === "checking"
              ? "Checking..."
              : backendStatus === "connected"
              ? `Connected${backendModel ? ` (${backendModel})` : ""}`
              : "Backend Offline"}
          </span>
        </button>

        <div className="profile">
          <div className="avatar">A</div>

          <div>
            <strong>Administrator</strong>
            <small>Project Admin</small>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
