"use client";

import { useEffect } from 'react';
import { app } from '@/lib/firebase'; // This will initialize firebase

export default function FirebaseInitializer() {
  useEffect(() => {
    // The import statement is enough to initialize Firebase on the client side.
  }, []);

  return null;
}
