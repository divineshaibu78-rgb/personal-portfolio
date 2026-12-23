import type { Metadata } from "next"; import "./globals.css";
export const metadata: Metadata = { title: "Shaibu Ojochegbe Divine | Developer & Designer", description: "Web Developer, Graphic Designer and Computer Science undergraduate at FUT Minna." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }