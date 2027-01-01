import type { Metadata } from "next";
import { Nunito, Press_Start_2P } from "next/font/google";
import "./globals.css";
import { TransitionProvider } from "./_components/Transition";
import { StartMenu } from "./_components/StartMenu";

const pixelFont = Press_Start_2P({
  variable: "--font-pixel",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const bodyFont = Nunito({
  variable: "--font-body",
  weight: ["600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vepaul Hariprashad · Pokémon Portfolio",
  description:
    "Vepaul Hariprashad — Software, Infrastructure & ML Engineer, CS + Data Science at UCF. Experience, projects and research, presented as a Pokémon battle.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${pixelFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <TransitionProvider>
          <div className="relative z-10 flex flex-col flex-1">
            {children}
          </div>
          <StartMenu />
        </TransitionProvider>
      </body>
    </html>
  );
}
