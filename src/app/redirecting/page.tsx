'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

export default function RedirectPage() {
  const [timeLeft, setTimeLeft] = useState(5);
  const searchParams = useSearchParams();
  const type = searchParams.get('type');

  useEffect(() => {
    if (timeLeft <= 0) {
      // 1. Eksekusi Smartlink Adsterra lo di tab baru biar cuan masuk
      window.open("https://www.effectivecpmnetwork.com/hqe6eazt7?key=d3c6957f4b6fb02b123c81cdbc32c686", "_blank");

      // 2. Alihkan halaman utama ke link asli Poppo biar mereka tetep join
      if (type === 'agency') {
        window.location.href = "https://invite-poppo.com/pSjNJD";
      } else {
        window.location.href = "https://invite-poppo.com/2xkmr4";
      }
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, type]);

  return (
    <div style={{ textAlign: 'center', padding: '100px 20px', fontFamily: 'sans-serif', maxWidth: '500px', margin: '0 auto', color: '#ffffff', backgroundColor: '#111827', minHeight: '100vh' }}>
      <h2 style={{ color: '#f3f4f6', fontSize: '24px', fontWeight: 'bold' }}>Connecting to Secure Registration Server...</h2>
      <p style={{ color: '#9ca3af', marginTop: '10px' }}>Please wait while we set up your official Poppo Live onboarding link.</p>
      <h1 style={{ color: '#f43f5e', fontSize: '72px', margin: '30px 0', fontWeight: 'black' }}>{timeLeft}</h1>
      <p style={{ color: '#6b7280', fontSize: '12px' }}>Do not close or refresh this page.</p>
    </div>
  );
}