'use client';
import { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import GoogleLoginButton from '@/components/auth/GoogleLoginButton';

export default function SignUpPage() {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');

const handleSignup = async (e: any) => {
  e.preventDefault();
  try {
    await createUserWithEmailAndPassword(auth, email, password);
    alert('Signup successful!');
  } catch (err) {
    console.error(err);
    alert('Signup failed!');
  }
};

return (
  <form onSubmit={handleSignup}>
    <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} required />
    <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required />
    <button type="submit">Sign Up</button>
    <GoogleLoginButton />
  </form>
);
}