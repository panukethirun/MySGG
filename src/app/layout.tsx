import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MySGG - Smart Manufacturing Solutions',
  description: 'MySGG เป็นผู้นำด้านการผลิตและโซลูชันอุตสาหกรรมครบวงจร ด้วยเทคโนโลยีที่ทันสมัยและประสบการณ์กว่า 20 ปี',
  keywords: ['MySGG', 'manufacturing', 'packaging', 'อุตสาหกรรม', 'บรรจุภัณฑ์'],
  openGraph: {
    title: 'MySGG - Smart Manufacturing Solutions',
    description: 'ผู้นำด้านการผลิตและโซลูชันอุตสาหกรรมครบวงจร',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="th">
      <head>
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
