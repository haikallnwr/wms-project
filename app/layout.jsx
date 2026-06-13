import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import { Toaster } from "@/components/ui/sonner";
import ThemeProvider from "@/components/provider/ThemeProvider";
import AuthProvider from "@/components/provider/AuthProvider";
import { NotificationProvider } from "@/components/provider/NotificationProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "WMS Project",
  description: "Warehouse Management System App PT. Gunjaya Dua Bersaudara",
};

export default function RootLayout({ children }) {
  return (
    <html suppressHydrationWarning lang="id" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col text-zinc-500 bg-zinc-100 dark:text-zinc-400 dark:bg-zinc-800/55">
        <AuthProvider>
          <ThemeProvider>
            <NotificationProvider>
              {children}
              <Toaster />
            </NotificationProvider>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
