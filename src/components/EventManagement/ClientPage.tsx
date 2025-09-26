"use client"
import useAuth from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'
import Sidebar from '../global/Sidebar'
import { ScrollArea } from '../ui/scroll-area'
import EventManagement from './EventManagement'
import { ModeToggle } from '../ModeToggle'

const ClientPage = ({
  year,
  month,
  day,
}: {
  year: string
  month: string
  day: string
}) => {
    const { user, loading } = useAuth()
    const router = useRouter()

    useEffect(() => {
        if (!loading && !user) {
            router.push("/login")
        }
    }, [user, loading, router])

    return (
        <div className="flex gap-4 p-4 h-screen bg-sidebar dark:bg-card">
            <Sidebar />
            <main className="flex-1 h-full border rounded-xl bg-background dark:bg-background/80">
                <ScrollArea className="h-full">
                    <EventManagement
                        year={parseInt(year, 10)}
                        month={parseInt(month, 10)}
                        day={parseInt(day, 10)}
                    />
                </ScrollArea>
            </main>
            <div className="absolute right-7 top-7">
                <ModeToggle />
            </div>
        </div>
    )
}

export default ClientPage