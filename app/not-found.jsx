import Link from 'next/link';
export default function NotFound() {
  return <div className="band tall"><h1>We couldn’t find that page</h1><p>It may have moved when the site changed.</p><div className="actions"><Link className="pill" href="/">Go to the home page</Link></div></div>;
}
