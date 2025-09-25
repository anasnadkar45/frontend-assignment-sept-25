'use client';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Button } from '../ui/button';

export default function LogoutButton() {
  const handleLogout = async () => {
    await signOut(auth);
    alert('Logged out!');
  };

  return <Button onClick={handleLogout} className='w-full'>Logout</Button>;
}