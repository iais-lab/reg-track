import './globals.css'

export const metadata = {
  title: 'UAE Construction Legal Pulse',
  description: 'Senior Counsel Monitoring Portal',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
