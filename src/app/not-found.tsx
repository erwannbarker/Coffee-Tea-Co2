import { Empty, Page } from "@/components/Page";

export default function NotFound() {
  return <Page title="Page not found" width="sm"><Empty text="That page doesn't exist, or the product is no longer sold." href="/shop" action="Browse the shop" /></Page>;
}
