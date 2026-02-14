import type { Metadata } from "next";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AIChatAssistant } from "@/components/chat/AIChatAssistant";

export const metadata: Metadata = {
  title: "Koyomi - Ancient Indian Astronomy Star Chart Digitization",
  description:
    "Digitally reconstruct ancient Indian astronomical knowledge by mapping traditional star charts (nakshatras), calculating planetary positions using Aryabhata's and Bhaskara's mathematical algorithms, and predicting eclipses with comparative analysis against modern astronomical data.",
  keywords: [
    "astronomy",
    "Indian astronomy",
    "nakshatra",
    "star chart",
    "eclipse prediction",
    "Aryabhata",
    "Bhaskara",
    "Surya Siddhanta",
    "planetary positions",
    "ancient astronomy",
  ],
  authors: [{ name: "Koyomi Team" }],
  openGraph: {
    title: "Koyomi - Ancient Indian Astronomy",
    description: "Ancient Wisdom Meets Modern Computing",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-background-void text-ghost-white antialiased">
        <TooltipProvider>
          <div className="relative min-h-screen">
            {/* Star field background */}
            <div className="fixed inset-0 star-field star-field-animated opacity-30 pointer-events-none" />
            
            {/* Main content */}
            <div className="relative z-10">{children}</div>
            
            {/* AI Chat Assistant */}
            <AIChatAssistant />
          </div>
        </TooltipProvider>
      </body>
    </html>
  );
}
