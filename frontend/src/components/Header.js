import { useEffect, useState } from "react";

import {
  Search,
  Wifi,
  WifiOff,
} from "lucide-react";

import { checkBackendHealth } from "../services/api";

function Header({ activePage }) {
  const [backendStatus, setBackendStatus] = useState("checking");

  useEffect(() => {
    checkBackendHealth()
      .then(() => setBackendStatus("connected"))
      .catch(() => setBackendStatus("disconnected"));
  }, []);

  return (
    <header className="header">
      <div>
        <h2>{activePage}</h2>
        <p>Welcome to your academic overview.</p>
      </div>

      <div className="header-right">
        <div
          className={`connection-status ${backendStatus}`}
          title="Flask backend connection"
        >
          {backendStatus === "connected" ? (
            <Wifi size={15} />
          ) : (
            <WifiOff size={15} />
          )}

          <span>
            {backendStatus === "checking"
              ? "Checking..."
              : backendStatus === "connected"
              ? "Backend Connected"
              : "Backend Offline"}
          </span>
        </div>

        <div className="search-box">
          <Search size={17} />
          <input placeholder="Search..." />
        </div>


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