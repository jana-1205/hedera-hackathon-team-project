// app/layout.jsx
import { Montserrat } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import Chatbot from '../components/Chatbot';
import { ContactUs } from "@/components/contact-us"

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
})

export const metadata = {
  title: "Give2Get - Transform Donations into Rewards",
  description:
    "A revolutionary platform that converts your donations into valuable tokens, creating a sustainable cycle of giving and receiving.",
  generator: "v0.app",
}

import MagneticButtons from '../components/MagneticButtons';
import SmoothTransitions from '../components/SmoothTransitions';
import ElegantHover from '../components/ElegantHover';
import InteractiveElectricBackground from '../components/InteractiveElectricBackground';
import ProfessionalBackground from '../components/ProfessionalBackground';
import { Providers } from './providers';

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={montserrat.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Providers>
            <ElegantHover />
            <MagneticButtons />
            <SmoothTransitions />
            <ProfessionalBackground />
            <InteractiveElectricBackground />
            {children}
            <Toaster />
          </Providers>
        </ThemeProvider>
        <Chatbot /> 
        <ContactUs />
      </body>
    </html>
  )
}