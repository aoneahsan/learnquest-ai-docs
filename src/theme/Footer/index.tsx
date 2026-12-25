import type { ReactNode } from 'react';
import { useLocation } from '@docusaurus/router';
import Footer from '@theme-original/Footer';
import { Postcards } from '../../components/ecosystem/Postcards';

/** The footer of every page, with our other products above it. The pages that list them don't repeat them. */
export default function FooterWithPostcards(): ReactNode {
  const { pathname } = useLocation();
  return (
    <>
      {!pathname.startsWith('/ecosystem') && <Postcards />}
      <Footer />
    </>
  );
}
