import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "World Landmarks",
  description: "Discover amazing landmarks from around the world",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="min-h-screen bg-white">
        <header className="border-b border-gray-200 bg-white">
          <div className="container mx-auto px-4 py-4">
            <nav>
              <a href="/" className="text-2xl font-bold text-gray-900 hover:text-blue-600">
                World Landmarks
              </a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="border-t border-gray-200 bg-gray-50 mt-16">
          <div className="container mx-auto px-4 py-8 text-center text-gray-600">
            <p>&copy; 2024 World Landmarks. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
