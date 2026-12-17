import SiteFooter from "@/components/SiteFooter";
import FullMenuView from "@/components/menu/FullMenuView";
import type { Locale } from "@/app/i18n";

interface Props {
  params: Promise<{ locale: Locale }>;
}

export default async function MenuPage({ params }: Props) {
  const { locale } = await params;

  return (
    <main style={{ overflowX: "hidden" }}>
      <FullMenuView locale={locale} />
      <SiteFooter locale={locale} />
    </main>
  );
}