import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav>
          <Link href="/" className="mr-4">Home</Link>
          <Link href="/about" className="mr-4">About</Link>
          <Link href="/login">Login</Link>
        </nav>
        {children}
        <footer>This footer appears on EVERY page</footer>
      </body>
    </html>
  );
}
