import "./globals.css";

export const metadata = {
  title: "OMS App",
  description: "Frontend OMS pakai Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full bg-white">
      <body className="h-full">{children}</body>
    </html>
  );
}
