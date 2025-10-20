import {Poppins} from 'next/font/google'
import "./globals.css";
import Header from './components/Header';

const poppins = Poppins({
  weight: ['400', '700'],
  subsets: ['latin']
});

export const metadata = {
  title: "chinedu next crash course",
  description: "learning next from traversey",
  keywords: 'web development, frontend, javascript, react,node, vue, html, css, tailwind'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={poppins.className}
      >
        <Header />
        <main className='container'>{children}</main>
      </body>
    </html>
  );
}
