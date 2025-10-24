"use client";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Providers from "./providers/Provides";
import "./globals.css";
import PopupContext from "@/contexts/PopupContext";
import { usePopup } from "@/hooks/usePopup";
import SettingsContext from "@/contexts/SettingsContext";
import { useSetting } from "@/hooks/useSetting";
import Web3Context from "@/contexts/Web3Context";
import { useWeb3 } from "@/hooks/useWeb3";
import UserContext from "@/contexts/UserContext";
import { useUser } from "@/hooks/useUser";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com"></link>
        <link rel="preconnect" href="https://fonts.gstatic.com"></link>
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&display=swap"
          rel="stylesheet"
        ></link>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <UserContext.Provider value={useUser()}>
          <PopupContext.Provider value={usePopup()}>
            <SettingsContext.Provider value={useSetting()}>
              <Web3Context.Provider value={useWeb3()}>
                <Providers>{children}</Providers>
              </Web3Context.Provider>
            </SettingsContext.Provider>
          </PopupContext.Provider>
        </UserContext.Provider>
      </body>
    </html>
  );
}
