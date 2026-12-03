import { Geist, Geist_Mono } from "next/font/google";

// The faces of the 2brain interface: a neutral grotesque for text and a mono
// for type chips, counters and technical names.
export const twoBrainSans = Geist({
  subsets: ["latin"],
  variable: "--font-twobrain-sans",
  display: "swap",
});

export const twoBrainMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-twobrain-mono",
  display: "swap",
});
