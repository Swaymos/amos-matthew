import "./globals.css";
import { siteFont } from "./fonts";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Matt Fredette Clone",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={siteFont.className}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
