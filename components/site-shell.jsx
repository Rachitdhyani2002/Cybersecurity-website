 "use client";
import Link from "next/link";
import { useState } from "react";
import { ShieldCheck, Menu, X, Search, Github, ArrowUpRight } from "lucide-react";
export default function SiteShell({children}) {
  const [open,setOpen]=useState(false);
  return <>
    <header className="topbar">
      <Link href="/" className="brand"><span className="brand-mark"><ShieldCheck size={21}/></span><span>CYBER<span className="brand-accent">ACADEMY</span></span></Link>
      <button className="mobile-menu" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
      <nav className={open?"nav-links nav-open":"nav-links"}>
        <Link href="/#curriculum" onClick={()=>setOpen(false)}>Explore topics</Link>
        <Link href="/#lessons" onClick={()=>setOpen(false)}>Lessons</Link>
        <Link href="/#roadmap" onClick={()=>setOpen(false)}>Learning path</Link>
        <Link className="nav-cta" href="/#curriculum" onClick={()=>setOpen(false)}>Start learning <ArrowUpRight size={15}/></Link>
      </nav>
    </header>
    {children}
    <footer className="footer">
      <Link href="/" className="brand"><span className="brand-mark"><ShieldCheck size={19}/></span><span>CYBER<span className="brand-accent">ACADEMY</span></span></Link>
      <p>Clear concepts. Practical knowledge. Safer systems.</p>
      <span className="footer-right">FREE INDEPENDENT LEARNING PROJECT</span>
    </footer>
  </>;
}
