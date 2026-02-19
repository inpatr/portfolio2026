'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTypewriter } from "@/hooks/useTypewriter";


export default function Home() {
  const router = useRouter();

  const [showSecondPrompt, setShowSecondPrompt] = useState(false);
  const [showThirdPrompt, setShowThirdPrompt] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [showCursor, setShowCursor] = useState(false);
  
  function handleNavAnimation() {
    setTimeout(() => setShowNav(true), 300);
    setTimeout(() => setShowThirdPrompt(true), 1000);
    setTimeout(() => setShowCursor(true), 1500);
  }

  const cdFirstTyped = useTypewriter(
    "cd /inga-traub",
    100,
    true,
    () => setShowSecondPrompt(true)
  );

  const lsSecondTyped = useTypewriter(
    "ls",
    200,
    true,
    () => handleNavAnimation()
  )

  return (
        <div className="flex min-h-screen font-mono">
         <main className="flex min-h-screen w-full max-w-3xl flex-col items-start text-xl py-32 px-8 sm:items-start">
          <div className="flex flex-row py-2"><p className="secondary-text">$ ~</p><span className="px-4">{cdFirstTyped}</span></div>
          <div className="flex flex-row py-2">
            <p className={`secondary-text ${showSecondPrompt ? "block" : "hidden"}`}>$ ~/inga-traub/</p><p className="px-4">{lsSecondTyped}</p></div>
          <div className={`py-2 ${showNav ? "block" : "hidden"}`}>
            <Link href="/developer">developer/</Link><p>bio/</p><p>contact/</p><p>likeable-things/</p></div>
         <div className="flex flex-row py-2"><p className={`secondary-text ${showThirdPrompt ? "block" : "hidden"}`}>$ ~/inga-traub/</p><p className={`px-4 ${showCursor ? "cursor" : "hidden"}`}>|</p></div>
      </main>
    </div>
  );
}
