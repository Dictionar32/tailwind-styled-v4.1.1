/**
 * lib/registry.tsx — styled-components SSR Registry
 *
 * WAJIB untuk Next.js App Router + styled-components v6.
 * Mencegah flash of unstyled content (FOUC) saat hydration.
 *
 * Cara pakai: wrap children di root layout.tsx:
 *
 *   import StyledComponentsRegistry from "@/lib/registry"
 *
 *   export default function RootLayout({ children }) {
 *     return (
 *       <html>
 *         <body>
 *           <StyledComponentsRegistry>
 *             {children}
 *           </StyledComponentsRegistry>
 *         </body>
 *       </html>
 *     )
 *   }
 *
 * Reference: https://nextjs.org/docs/app/building-your-application/styling/css-in-js
 */

"use client"

import React, { useState } from "react"
import { useServerInsertedHTML }   from "next/navigation"
import { ServerStyleSheet, StyleSheetManager } from "styled-components"

export default function StyledComponentsRegistry({
  children,
}: {
  children: React.ReactNode
}) {
  // Hanya buat StyleSheet satu kali dengan lazy initial state
  // x-ref: https://reactjs.org/docs/hooks-reference.html#lazy-initial-state
  const [styledComponentsStyleSheet] = useState(() => new ServerStyleSheet())

  useServerInsertedHTML(() => {
    const styles = styledComponentsStyleSheet.getStyleElement()
    // Wajib dipanggil setelah getStyleElement() untuk membersihkan sheet
    styledComponentsStyleSheet.instance.clearTag()
    return <>{styles}</>
  })

  // Di browser: render langsung tanpa StyleSheetManager
  if (typeof window !== "undefined") return <>{children}</>

  return (
    <StyleSheetManager sheet={styledComponentsStyleSheet.instance}>
      {children}
    </StyleSheetManager>
  )
}
