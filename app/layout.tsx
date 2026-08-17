import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:"KERN AI — Applied Intelligence",
  description:"AI systems designed for real-world operations.",
  openGraph:{title:"KERN AI",description:"Built to think.",images:[{url:"/og.png",width:1536,height:1024}]},
  twitter:{card:"summary_large_image",title:"KERN AI",description:"Built to think.",images:["/og.png"]},
  icons:{icon:"/favicon.svg",shortcut:"/favicon.svg"}
};

export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
