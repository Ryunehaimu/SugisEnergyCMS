'use client';

import { usePathname } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function SiteChrome({
  children,
  cms,
}: {
  children: React.ReactNode;
  cms: unknown;
}) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <>
      {!isAdmin && <Navbar cms={cms} />}
      {children}
      {!isAdmin && <Footer cms={cms} />}
    </>
  );
}
