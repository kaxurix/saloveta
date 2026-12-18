import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { data } from "@/data/invitationData";
import "./globals.css";
const serif = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--serif",
  adjustFontFallback: false,
  fallback: ["LocalFraunces"],
});
const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--sans",
  adjustFontFallback: false,
  fallback: ["LocalJakarta"],
});
export const metadata = {
  title: data.title,
  metadataBase: new URL("https://saloveta.vercel.app"),
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={serif.variable + " " + sans.variable}>
      <body>{children}</body>
    </html>
  );
}
