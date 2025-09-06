import "./globals.css";
import { SessionProvider } from "next-auth/react";
import Nav from "@/components/Nav";

export const metadata = {
  title: "Minitube",
  description: "Minimal video hosting app"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SessionProvider>
          <Nav />
          <main className="container py-6">{children}</main>
        </SessionProvider>
      </body>
    </html>
  );
}
