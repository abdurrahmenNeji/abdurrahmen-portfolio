import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AgentInspectorOverlay from "./components/AgentInspectorOverlay";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abdurrahmen Neji — Information Systems Security & Software Engineering",
  description:
    "Portfolio of Abdurrahmen Neji — Master's student in Information Systems Security and junior developer building web apps, QA automation, networking labs, and cybersecurity projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <AgentInspectorOverlay />
      </body>
    </html>
  );
}