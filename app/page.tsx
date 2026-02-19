'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useTypewriter } from "@/hooks/useTypewriter";


export default function Home() {
  const router = useRouter();

  const [showSecondPrompt, setShowSecondPrompt] = useState(false);
  const [showThirdPrompt, setShowThirdPrompt] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [showCursor, setShowCursor] = useState(false);
  const [navTarget, setNavTarget] = useState<string | null>(null);

  function handleNavAnimation() {
    setTimeout(() => setShowNav(true), 300);
    setTimeout(() => setShowThirdPrompt(true), 1000);
    setTimeout(() => setShowCursor(true), 1500);
  }

  const { text: navCommand, isFinished: navFinished } = useTypewriter(
    navTarget ? `cd ${navTarget}` : "",
    300,
    true,
    );

  useEffect(() => {
      console.log("navTarget:", navTarget);
  console.log("navFinished:", navFinished);
    if (!navCommand) return;
    if (!navFinished) return;

    router.push(`/${navTarget}`)
  }, [navFinished, navCommand, router])

  const { text: cdFirstTyped, isFinished: cdFirstFinished } = useTypewriter(
    "cd /inga-traub",
    100,
    true,
    () => setShowSecondPrompt(true)
  );

  const { text: lsSecondTyped, isFinished: lsSecondFinished } = useTypewriter(
    "ls",
    200,
    true,
    () => handleNavAnimation()
  )

  function createNavCommandAnimation(pseudoDirectory: string) {
    setShowCursor(false);
    setNavTarget(pseudoDirectory);
  }

  return (
        <div className="flex min-h-screen font-mono">
         <main className="flex min-h-screen w-full max-w-3xl flex-col items-start text-xl py-32 px-8 sm:items-start">
          <div className="flex flex-row py-2"><p className="secondary-text">$ ~</p><span className="px-4">{cdFirstTyped}</span></div>
          <div className="flex flex-row py-2">
            <p className={`secondary-text ${showSecondPrompt ? "block" : "hidden"}`}>$ ~/inga-traub/</p><p className="px-4">{lsSecondTyped}</p></div>
          <div className={`py-2 ${showNav ? "block" : "hidden"}`}>
            <p onClick={() => createNavCommandAnimation("developer")}>developer/</p>
            <p onClick={() => createNavCommandAnimation("bio")}>bio/</p>
            <p onClick={() => createNavCommandAnimation("contact")}>contact/</p>
            <p onClick={() => createNavCommandAnimation("likeables")}>likeable-things/</p>
          </div>
         <div className="flex flex-row py-2">
          <p className={`secondary-text ${showThirdPrompt ? "block" : "hidden"} flex-shrink-0`}>$ ~/inga-traub/</p>
          <p className={`px-4 ${showCursor ? "cursor" : "hidden"}`}>|</p>
          <p className="px-4 min-w-0 break-words">{navCommand}</p>
        </div>
      </main>
    </div>
  );
}
