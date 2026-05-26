import './globals.css'

export const metadata = {
  title: 'Ajan Simit - AI Agent Platform',
  description: 'CrewAI ile güçlendirilmiş modern AI ajan platformu',
}

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className="dark">
      <head>
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}