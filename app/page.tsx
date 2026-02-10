import Link from 'next/link';

export default function Home() {
  return (
        <div className="flex min-h-screen font-mono">
         <main className="flex min-h-screen w-full max-w-3xl flex-col items-start text-xl py-32 px-8 sm:items-start">
          <div className="flex flex-row py-2"><p className="secondary-text">$ ~</p><span className="px-4">cd /inga-traub</span></div>
          <div className="flex flex-row py-2"><p className="secondary-text">$ ~/inga-traub/</p><p className="px-4">ls</p></div>
          <div className="py-2">
          <Link href="/developer">developer/</Link><p>bio/</p><p>contact/</p><p>likeable-things/</p></div>
         <div className="flex flex-row py-2"><p className="secondary-text">$ ~/inga-traub/</p><p className="px-4">cd ...</p></div>
      </main>
    </div>
  );
}
