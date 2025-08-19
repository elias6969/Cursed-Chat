import React from "react";
import ReactDOM from "react-dom/client";
import { ChatWindow } from "./components/ChatWindow";
import "./index.css"; // optional, see below

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ChatWindow />
  </React.StrictMode>
);
