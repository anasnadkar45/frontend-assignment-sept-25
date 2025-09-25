'use client';
import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import GoogleLoginButton from '@/components/auth/GoogleLoginButton';
import useAuth from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const { user, loading } = useAuth();
    const router = useRouter();
    const today = new Date()

    if(user?.email){
        router.push(`/${today.getFullYear()}/${today.getMonth()}/${today.getDate()}`)
    }

    const handleLogin = async (e: any) => {
        e.preventDefault();
        try {
            await signInWithEmailAndPassword(auth, email, password);
            alert('Login successful!');
        } catch (err) {
            console.error(err);
            alert('Login failed!');
        }
    };

    return (
        <form onSubmit={handleLogin}>
            <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required />
            <button type="submit">Login</button>
            <GoogleLoginButton />
        </form>
    );
}
