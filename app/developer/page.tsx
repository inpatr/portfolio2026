
import Image from 'next/image';
import Link from 'next/link';
import ArrowBack from '../../assets/arrow_back_24dp_BB953C_FILL0_wght400_GRAD0_opsz24.svg'

export default function Developer(){
  return (
    <div className="flex flex-col font-mono">
        <header className="fixed">
          <Link className="flex flex-row pt-2 px-2" href="/"><Image src={ArrowBack} alt="back" /><p className="secondary-text px-2">back</p></Link>
          <div className="flex flex-row px-4 py-2"><p className="secondary-text">$ ~/inga-traub/developer</p></div>
        </header>
        <main className="flex min-h-screen w-full max-w-3xl flex-col text-xl px-6 pt-24">
          <h1 className="page-headline">Projects</h1>
          <p className="py-8">An overview of some coding projects I have done.</p>
          <h3 className="secondary-text text-xl underline py-4">Project 1</h3>
          <p>Lorem Ipsum dolor sit amet.</p>
        </main>
    </div>
  )
}
