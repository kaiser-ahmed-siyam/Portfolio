import Link from "next/link";

export default function NotFound() { return <main className="not-found section-shell"><p className="section-label">404 · Not found</p><h1>This page went<br /><em>elsewhere.</em></h1><Link className="button button-primary" href="/">Back home →</Link></main>; }
