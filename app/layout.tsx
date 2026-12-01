import "./globals.css"
import localFont from "next/font/local"
import type React from "react"
import { ThemeProvider } from "./providers/theme-provider"
import { LanguageProvider } from "./providers/language-provider"
import ThemeControlsFixed from "./components/theme-controls-fixed"
import AIChatbot from "./components/ai-chatbot"

const inter = localFont({
  src: "../public/fonts/inter-latin.woff2",
  weight: "100 900",
})

export const metadata = {
  title: "Momen Tarek - AI & Tech Portfolio",
  description: "Portfolio of Momen Tarek - AI Developer and Innovator in Technology",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `
            /* Hide any v0 branding */
            [data-v0-t], 
            .v0-badge,
            .v0-watermark,
            [class*="v0"],
            [id*="v0"],
            iframe[src*="v0"],
            div[style*="v0"],
            .built-with-v0 {
              display: none !important;
              visibility: hidden !important;
              opacity: 0 !important;
              position: absolute !important;
              left: -9999px !important;
              top: -9999px !important;
              width: 0 !important;
              height: 0 !important;
              overflow: hidden !important;
            }
            
            /* Additional v0 badge hiding */
            div[style*="position: fixed"][style*="bottom"][style*="right"],
            div[style*="position: fixed"][style*="bottom"][style*="left"] {
              display: none !important;
            }
            
            /* Hide any floating badges */
            div[style*="z-index: 999"],
            div[style*="z-index: 9999"] {
              display: none !important;
            }
          `,
          }}
        />
      </head>
      <body className={inter.className}>
        <LanguageProvider>
          <ThemeProvider>
            {children}
            <ThemeControlsFixed />
            <AIChatbot />
          </ThemeProvider>
        </LanguageProvider>
      {/* v0 - built-with badge */}
  <div dangerouslySetInnerHTML={{ __html: `<div id="v0-built-with-button-eb05b6c7-9f1a-40a2-9d30-73b00b859460" style="
border: 1px solid hsl(0deg 0% 100% / 12%);
position: fixed;
bottom: 24px;
right: 24px;
z-index: 1000;
background: #121212;
color: white;
padding: 8px 12px;
border-radius: 8px;
font-weight: 400;
font-size: 14px;
box-shadow: 0 2px 8px rgba(0,0,0,0.12);
letter-spacing: 0.02em;
transition: all 0.2s;
display: flex;
align-items: center;
gap: 4px;
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
">
<a
  href="https://v0.app/chat/api/open/built-with-v0/b_oz9xuceyOUm?ref=SFFGN3"
  target="_blank"
  rel="noopener"
  style="
    color: inherit;
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 4px;
  "
>
  Built with
  <svg
    fill="currentColor"
    viewBox="0 0 147 70"
    xmlns="http://www.w3.org/2000/svg"
    style="width: 20px; height: 20px;"
  >
    <path d="M56 50.2031V14H70V60.1562C70 65.5928 65.5928 70 60.1562 70C57.5605 70 54.9982 68.9992 53.1562 67.1573L0 14H19.7969L56 50.2031Z" />
    <path d="M147 56H133V23.9531L100.953 56H133V70H96.6875C85.8144 70 77 61.1856 77 50.3125V14H91V46.1562L123.156 14H91V0H127.312C138.186 0 147 8.81439 147 19.6875V56Z" />
  </svg>
</a>

<button
  onclick="document.getElementById('v0-built-with-button-eb05b6c7-9f1a-40a2-9d30-73b00b859460').style.display='none'"
  onmouseenter="this.style.opacity='1'"
  onmouseleave="this.style.opacity='0.7'"
  style="
    background: none;
    border: none;
    color: white;
    cursor: pointer;
    padding: 2px;
    margin-left: 4px;
    border-radius: 2px;
    display: flex;
    align-items: center;
    opacity: 0.7;
    transition: opacity 0.2s;
    transform: translateZ(0);
  "
  aria-label="Close"
>
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M18 6L6 18M6 6l12 12"/>
  </svg>
</button>

<span style="
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
">
  v0
</span>
</div>` }} />
</body>
    </html>
  )
}
