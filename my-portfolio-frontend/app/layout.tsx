// app/layout.tsx
import '../styles/global.css'
import Navbar from '../components/Navbar'
import { AuthProvider } from '../context/AuthContext'

export const metadata = {
  title: 'My Portfolio',
  description: 'Modern, professional portfolio built with Next.js and Tailwind CSS',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 min-h-screen w-screen m-0 p-0 flex flex-col overflow-x-hidden">
        <AuthProvider>
          <Navbar />
          <main className="flex-grow w-full m-0 p-0">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  )
}
