import type { Metadata } from "next";
import "./globals.css";
import {origin} from "./site-origin";
export const metadata: Metadata = {
 metadataBase:new URL(origin),
 title:{default:"ALASH: AWAKEN! — A historical graphic novel",template:"%s | ALASH"},
 description:"Orenburg, 1917. One letter, one newspaper, one generation's dream. Read the original Kazakh historical graphic novel in English or Kazakh, free.",
 icons:{icon:"/favicon.svg"},other:{"ai-assisted-illustrations":"true"},
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body>{children}</body></html>;
}
