import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/primitives/SmoothScrollProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Kulkam Auto — Auto Repair & Diagnostics in Kibuli, Kampala | 24/7 Mobile Van",
  description:
    "Expert car repairs, computer diagnostics, and mobile service van in Kibuli, Kampala. Toyota, Mercedes, Land Rover specialists. 24/7 emergency service. Call +256 752 699 063.",
  keywords: [
    "auto repair Kampala",
    "car diagnostics Kibuli",
    "mobile mechanic Kampala",
    "garage near Fire Masters",
    "brake repair Kampala",
    "engine repair Uganda",
    "Toyota mechanic Kampala",
    "Mercedes garage Kampala",
    "Land Rover repair Uganda",
  ],
  openGraph: {
    title: "Kulkam Auto — Your trusted auto repair partner in Kibuli",
    description:
      "24/7 car repairs, diagnostics & mobile van service in Kampala. Call +256 752 699 063.",
    type: "website",
    locale: "en_UG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
