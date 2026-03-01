import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export const metadata = {
  title: 'Vardee — Premium School Uniforms & Winter Wear | Solan, HP',
  description: 'Vardee is your trusted clothing brand in Solan, Himachal Pradesh. We offer premium school uniforms, winter jackets, sweaters, and accessories crafted for the hills.',
  keywords: 'school uniforms, winter clothing, Solan, Himachal Pradesh, Vardee, sweaters, jackets, winter wear',
  openGraph: {
    title: 'Vardee — Premium School Uniforms & Winter Wear',
    description: 'Quality school uniforms and winter clothing from the hills of Solan, Himachal Pradesh.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main style={{ paddingTop: 'var(--nav-height)' }}>
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
