"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-4">
        <Link href="/" className="text-xl font-bold">
          Coderabbit
        </Link>
        <div className="flex gap-6 text-sm">
          <Link href="/features">Features</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/resources">Resources</Link>
        </div>

        <div>
          <Link href="/login" className="px-4 py-2 bg-black text-white rounded-md">
            Log In
          </Link>

          <Link href="/getFreeTrial" className="ml-4 px-4 py-2 border border-black rounded-md">
            Get a Free Trail{" "}
          </Link>
        </div>
      </nav>
    </header>
  );
}
