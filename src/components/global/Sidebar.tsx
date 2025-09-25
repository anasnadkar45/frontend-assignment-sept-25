"use client"
import Image from "next/image"
import useAuth from "@/hooks/useAuth"
import LogoutButton from "../auth/Logout"
import { useState } from "react"
import { Calendar } from "../ui/calendar"
import { useRouter } from "next/navigation"

const Sidebar = () => {
    const [date, setDate] = useState<Date | undefined>(new Date())
    const { user, loading } = useAuth();

    const router = useRouter();

    const handleSelectDate = (selectedDate: Date) => {
        setDate(selectedDate)
        router.push(`/${selectedDate.getFullYear()}/${selectedDate.getMonth() + 1}/${selectedDate.getDate()}`)
    }

    return (
        <nav className="w-fit h-full flex flex-col">
            {/* Logo */}
            <div className="flex items-center bg-card px-2 py-2 border gap-1 rounded-xl">
                <Image src={'/logo.webp'} alt='Offset Logo' width={35} height={50} className='rounded-md bg-white p-1' />
                <span className="font-bold text-xl">emanualAI</span>
            </div>

            {/* Main Navigation */}
            <div className="flex-1 py-4">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={handleSelectDate}
                    className="rounded-lg border bg-background/80"
                />
            </div>

            {/* User Profile */}
            <div className="p-2 border space-y-4 rounded-xl bg-card">
                <div className="flex items-center gap-3">
                    {loading ? "loading" : <Image
                        src={user?.photoURL as string}
                        alt={user?.displayName as string}
                        width={32}
                        height={32}
                        className="rounded-full"
                    />}
                    <div className="flex-1">
                        <p className="text-sm font-medium">{user?.displayName}</p>
                        <p className="text-xs text-muted-foreground/65">{user?.email}</p>
                    </div>
                </div>
                <LogoutButton />
            </div>
        </nav>
    )
}

export default Sidebar