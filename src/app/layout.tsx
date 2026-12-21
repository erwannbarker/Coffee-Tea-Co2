import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Theme from "@/components/Theme";

export const metadata: Metadata = {
  title: { default: "Coffee & Tea Co2", template: "%s | Coffee & Tea Co2" },
  description: "Buy coffee and tea by the bag, or have it delivered on a subscription.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB">
      <body style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Theme>
          <Header />
          <main style={{ flexGrow: 1 }}>{children}</main>
          <Footer />
        </Theme>
      </body>
    </html>
  );
}
