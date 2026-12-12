import Link from "next/link";
import SiteShell from "../components/site-shell";
export default function NotFound(){return <SiteShell><main className="inner-page not-found"><div className="eyebrow">404 / NOT FOUND</div><h1 className="page-title">This page doesn't exist<span>.</span></h1><p className="page-intro">The lesson or category may have moved.</p><Link href="/" className="button button-primary">Return to Cyber Academy</Link></main></SiteShell>}
