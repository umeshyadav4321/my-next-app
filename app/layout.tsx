import Footer from "./components/Footer";
import Header from "./components/Header";
import "./globals.css";
import type { Metadata } from "next";
// import Header from "../components/Header";
// import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "My Next.js App",
  description: "Learning Next.js basics with TypeScript",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main style={{ padding: "1rem" }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
