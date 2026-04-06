import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: [
    {
      path: "../../public/fonts/Inter/Inter-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Inter/Inter-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Inter/Inter-SemiBold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/Inter/Inter-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/Inter/Inter-ExtraBold.otf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

const sora = localFont({
  src: [
    {
      path: "../../public/fonts/Sora/Sora-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Sora/Sora-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Sora/Sora-SemiBold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/Sora/Sora-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/Sora/Sora-ExtraBold.otf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-sora",
  display: "swap",
});

export const metadata = {
  title: "Auvion - Finance Dashboard",
  description: "Created by @satyamkumar",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${inter.variable} ${sora.variable} min-h-full flex flex-col antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
