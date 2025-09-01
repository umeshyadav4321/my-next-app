import Link from "next/link";

export default function Header() {
  return (
    <header style={{ padding: "1rem", background: "#f0f0f0" }}>
      <nav>
        <Link href="/" style={{ marginRight: "1rem" }}>Home</Link>
        <Link href="/about" style={{ marginRight: "1rem" }}>About</Link>
        <Link href="/products">Products</Link>
      </nav>
    </header>
  );
}
