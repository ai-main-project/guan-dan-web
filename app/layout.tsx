import type { Metadata, Viewport } from "next"
import { Inter, Fraunces, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz", "SOFT"],
})

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
})

export const metadata: Metadata = {
  title: "掼蛋图解教程",
  description:
    "掼蛋的可视化入门教程——牌组、目标、牌型与玩法，一步步学会这门源自江苏淮安的国民扑克游戏。",
  openGraph: {
    title: "掼蛋图解教程",
    description:
      "用图示一步步带你入门掼蛋：四人两队、对家为伴，从打 2 起步直至过 A 取胜。",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#f1ebdd",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="zh-CN"
      className={`${inter.variable} ${fraunces.variable} ${jetbrains.variable} bg-background`}
    >
      <body className="bg-background text-foreground antialiased">{children}</body>
    </html>
  )
}
