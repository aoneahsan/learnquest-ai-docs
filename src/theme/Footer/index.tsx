import type { ReactNode } from 'react';
import Footer from '@theme-original/Footer';
import { Postcards } from '../../components/ecosystem/Postcards';
import { useWhere } from '../../components/where';

/** The footer of every page, with our other products above it. The pages that list them don't repeat them. */
export default function FooterWithPostcards(): ReactNode {
  const { path } = useWhere();
  return (
    <>
      {!path.startsWith('/ecosystem') && <Postcards />}
      <Footer />
    </>
  );
}
