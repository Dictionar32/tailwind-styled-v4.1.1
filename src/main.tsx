import React from "react"
import ReactDOM from "react-dom/client"
import "./index.css"
import App from "./App"

import { loadDefaultTheme, loadBuiltinPlugins } from "tailwind-styled-v4"

// Load theme & plugins
loadDefaultTheme()
loadBuiltinPlugins()

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
