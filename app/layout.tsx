import type { Metadata } from 'next';
import './globals.css';
import './themes/terminal.css';
import './themes/cyber.css';
import './themes/beach.css';
import './themes/cosmos.css';
import './themes/cartoon.css';
import './themes/trainer.css';
import './themes/gadget.css';
import './themes/bricks.css';
import './themes/clay.css';
import './themes/popart.css';
import './themes/matsuri.css';
import './themes/sakura.css';
import './themes/pixel.css';
import './themes/manga.css';
import './themes/color-manga.css';
export const metadata: Metadata = {title:'Vaibhav Raj Singh · a little corner of the internet',description:'Links, little discoveries, and a slower kind of space. Welcome to Vaibhav’s anime-inspired corner.',icons:{icon:'/favicon.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
