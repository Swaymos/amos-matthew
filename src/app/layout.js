import "./globals.css";
import { siteFont } from "./fonts";

export const metadata = {
  title: "Amos Matthew Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={siteFont.className}>
        {children}
      </body>
    </html>
  );
}
