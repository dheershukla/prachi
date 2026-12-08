import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "Dr. Prachi Daga Gupta | Gastroenterologist in Lucknow", template: "%s | Dr. Prachi Daga Gupta" },
  description: "Compassionate, evidence-led gastroenterology care in Lucknow.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
