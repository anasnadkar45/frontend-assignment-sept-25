'use client'

import { useState, useEffect } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import GoogleLoginButton from '@/components/auth/GoogleLoginButton'
import useAuth from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'

export default function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)

    const { user } = useAuth()
    const router = useRouter()
    const today = new Date()

    useEffect(() => {
        if (user?.email) {
            router.push(`/${today.getFullYear()}/${today.getMonth() + 1}/${today.getDate()}`)
        }
    }, [user, router, today])

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            const user = await signInWithEmailAndPassword(auth, email, password)
            if (user) {
                toast.success("User Loggedin Successfully")
            }
        } catch (err) {
            console.error(err)
            toast.error('Login failed!')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-muted">
            <Card className="w-full max-w-sm shadow-lg">
                <CardHeader>
                    <CardTitle className="text-2xl font-bold text-center">Login</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <Label>Email</Label>
                            <Input
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <Label>Password</Label>
                            <Input
                                type="password"
                                placeholder="********"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <Button type="submit" disabled={loading} className="w-full">
                            {loading ? "Login..." : "Login"}
                        </Button>
                        <GoogleLoginButton />
                    </form>
                </CardContent>
                <CardFooter>
                    <p>Dont have an account <span><a href="/signup" className='underline'>signup</a></span></p>
                </CardFooter>
            </Card>
        </div>
    )
}
