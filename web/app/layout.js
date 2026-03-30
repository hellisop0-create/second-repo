import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Nike Store",
  description: "Modern eCommerce store built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-black">
        <Navbar />
        <main className="min-h-screen px-4 md:px-8 lg:px-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}