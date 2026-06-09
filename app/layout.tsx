import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Vercel Cost Tracker — Track & Optimize Vercel Deployment Costs',
  description: 'Monitor Vercel usage, track costs per project, identify expensive functions, and get optimization recommendations. Built for indie developers and small teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8226d660-17a9-407e-a9d9-2410267252c8"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
