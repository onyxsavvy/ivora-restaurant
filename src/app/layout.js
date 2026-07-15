import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
});

export const metadata = {
  title: "Ivora - Multicuisine Casual Dining Restaurant in Ranchi",
  description:
    "Ivora is an everyday-elegant, family-friendly multicuisine restaurant in Lalpur, Ranchi. Serving North Indian, Chinese, and Continental flavors like home.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${poppins.variable}`}>
        {children}
      </body>
    </html>
  );
}
