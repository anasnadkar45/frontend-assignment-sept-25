"use client"
import useAuth from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import React from 'react'

const page = () => {
  const { user, loading } = useAuth();
  const router = useRouter();

  if (loading) return <p>Loading...</p>;
  if (!user) {
    router.push('/login');
    return null;
  } else {
    const router = useRouter();
    const today = new Date()

    router.push(`/${today.getFullYear()}/${today.getMonth()}/${today.getDate()}`)
  }
  return (
    <div>
     
    </div>
  )
}

export default page