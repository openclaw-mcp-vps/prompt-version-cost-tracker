import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PromptTrack — Track AI Prompt Costs Across Versions",
  description: "Log prompt versions, track token costs, and discover which prompts are burning your budget fastest."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a382733a-85d4-42a2-b797-af4c9bf83e41"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
