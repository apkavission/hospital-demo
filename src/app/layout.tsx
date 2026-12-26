
import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/providers/theme-provider";
import { AuthProvider } from "@/context/auth-context";
import { Toaster } from "react-hot-toast";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Oda Government Hospital | Healthcare for Everyone",
    template: "%s | Oda Government Hospital",
  },
  description:
    "Oda Government Hospital, Akim Oda, Ghana. Healthcare information, patient services and hospital resources.",
  applicationName: "ODA Healthcare",
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#091512",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <AuthProvider>
            {children}

            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3500,
              }}
            />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
