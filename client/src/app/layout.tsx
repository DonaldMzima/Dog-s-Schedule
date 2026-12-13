import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { AppToaster } from "@/components/app-toaster";
import { ThemeProvider } from "@/components/theme";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Ambletail", template: "%s · Ambletail" },
  description: "Bookings, live GPS walks, report cards and payments for dog walkers and pet sitters.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ClerkProvider
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
      signInFallbackRedirectUrl="/dashboard"
      signUpFallbackRedirectUrl="/dashboard"
    >
      <html lang="en" suppressHydrationWarning className="h-full antialiased">
        <body className="min-h-full font-sans">
          <ThemeProvider>
            {children}
            <AppToaster />
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
