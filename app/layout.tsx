import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'Vaibhav Raj Singh · a little corner of the internet',description:'Links, little discoveries, and a slower kind of space. Welcome to Vaibhav’s anime-inspired corner.',icons:{icon:'/favicon.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
