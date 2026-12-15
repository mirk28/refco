import { CoinDbPage, coinDbMetadata } from "@/components/coin-db/CoinDbPage";

export const metadata = coinDbMetadata("en");

export default function Page() {
  return <CoinDbPage locale="en" />;
}
