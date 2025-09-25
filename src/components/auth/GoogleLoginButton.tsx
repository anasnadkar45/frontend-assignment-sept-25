'use client';
import { signInWithPopup, GoogleAuthProvider  } from 'firebase/auth';
import { auth } from '@/lib/firebase';

export default function GoogleLoginButton() {
const googleProvider = new GoogleAuthProvider();
const handleGoogleLogin = async () => {
  try {
    await signInWithPopup(auth, googleProvider);
    alert('Logged in with Google!');
  } catch (error) {
    console.error(error);
    alert('Google login failed.');
  }
};

return (
  <button onClick={handleGoogleLogin} className="bg-red-500 text-white px-4 py-2 rounded">
    Continue with Google
  </button>
);
}
