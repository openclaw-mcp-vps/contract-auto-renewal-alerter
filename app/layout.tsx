import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Contract Auto-Renewal Alerter — Never Miss a Deadline",
  description: "AI-powered contract scanning that extracts renewal dates and sends cancellation deadline alerts before you get locked in."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b5569aab-c0c1-43dd-9796-b8525b9fcacd"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
