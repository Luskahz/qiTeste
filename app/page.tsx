import { getPublicItemBank } from "@/data/itemBank.public";
import { DISCLAIMER, ITEM_BANK_VERSION, TEST_NAME } from "@/data/itemBank.private";
import CognitiveBatteryPage from "@/presentation/pages/CognitiveBatteryPage";

export default function HomePage() {
  return (
    <CognitiveBatteryPage
      testName={TEST_NAME}
      disclaimer={DISCLAIMER}
      itemBankVersion={ITEM_BANK_VERSION}
      questions={getPublicItemBank()}
    />
  );
}
