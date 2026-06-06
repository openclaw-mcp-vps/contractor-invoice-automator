import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Contractor Invoice Automator — Auto-generate invoices from GitHub commits',
  description: 'Connect GitHub or GitLab, set your hourly rates, and automatically generate professional PDF invoices from your commit activity. Built for freelance developers and agencies.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="37da8b92-4eb3-4518-b0c9-459f4e834574"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
