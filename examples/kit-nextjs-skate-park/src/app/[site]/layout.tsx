import { draftMode } from 'next/headers';
import Bootstrap from 'src/Bootstrap';
import { DocumentLanguage } from 'src/lib/DocumentLanguage';

export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ site: string }>;
}) {
  const { site } = await params;
  const { isEnabled } = await draftMode();

  return (
    <>
      <DocumentLanguage />
      <Bootstrap siteName={site} isPreviewMode={isEnabled} />
      {children}
    </>
  );
}
