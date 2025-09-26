'use client';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Button } from '../ui/button';
import { useState } from 'react';
import { toast } from 'sonner';

export default function GoogleLoginButton() {
  const [loading, setLoading] = useState(false)
  const googleProvider = new GoogleAuthProvider();
  const handleGoogleLogin = async () => {
    setLoading(true)
    try {
      const user = await signInWithPopup(auth, googleProvider);
      if(user){
        toast.success('Logged in with Google!');
      }
    } catch (error) {
      console.error(error);
      toast.error('Google login failed.');
    } finally {
      setLoading(false)
    }
  };

  return (
    <Button onClick={handleGoogleLogin} variant={'secondary'} disabled={loading} className="w-full">
      {loading ? "Signing Up With Google..." : "Continue with Google"}
    </Button>
  );
}
