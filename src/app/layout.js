import "./globals.css";

export const metadata = {
  title: "Coy — Discover",
  description: "Find your match with Coy's swipe-based discovery",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a1a] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
