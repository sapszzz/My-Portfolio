// app/dashboard/dashboard.tsx
'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '../../context/AuthContext'

export default function Dashboard() {
    const { user } = useAuth()
    const router = useRouter()

    useEffect(() => {
        if (!user) {
            router.push('/login/login')
        }
    }, [user, router])

    if (!user) return null // or loading spinner

    return (
        <section>
            <h1 className="text-3xl font-bold mb-4">Welcome, {user.email}!</h1>
            <p>This is your dashboard. You can customize this area to display your portfolio projects, stats, or anything else.</p>
        </section>
    )
}
