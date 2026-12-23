import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import './globals.css';
import { portfolioConfig as config } from '@/config/portfolio';
const inter=Inter({subsets:['latin'],variable:'--font-inter',display:'swap'});const space=Space_Grotesk({subsets:['latin'],variable:'--font-space',display:'swap'});
export const metadata:Metadata={title:config.personal.name+' — Portfolio',description:config.personal.bio,openGraph:{title:config.personal.name+' — Portfolio',description:config.personal.bio,type:'website'},twitter:{card:'summary_large_image',title:config.personal.name+' — Portfolio',description:config.personal.bio}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning style={{'--accent':config.theme.accentColor} as React.CSSProperties}><body className={inter.variable+' '+space.variable}><ThemeProvider attribute="class" defaultTheme="system" enableSystem>{children}</ThemeProvider></body></html>}
