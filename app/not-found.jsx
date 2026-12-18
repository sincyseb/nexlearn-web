'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

// Unknown URLs redirect to the home page, as before.
export default function NotFound() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/');
  }, [router]);
  return null;
}
