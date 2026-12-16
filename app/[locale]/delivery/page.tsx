import DeliveryGuide from "@/components/delivery/DeliveryGuide";
import type { Locale } from "@/app/i18n";

interface Props {
  params: Promise<{ locale: Locale }>;
}

export default async function DeliveryPage({ params }: Props) {
  const { locale } = await params;

  return <DeliveryGuide locale={locale} />;
}