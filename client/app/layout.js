import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata = {
  title: "Restaurant Management",
  description: "Restaurant POS and operations",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="restaurant" className="h-full">
      <body
        className={`${jakarta.variable} min-h-full font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
