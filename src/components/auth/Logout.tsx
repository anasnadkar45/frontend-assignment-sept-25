'use client';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Button } from '../ui/button';
import { redirect } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

export default function LogoutButton() {
  const [loading, setLoading] = useState(false)
  const handleLogout = async () => {
    setLoading(true);
    await signOut(auth);
    toast.success('Logged out!');
    redirect('/login')
  };

  return <Button onClick={handleLogout} disabled={loading} className='w-full'>Logout</Button>;
}