import "./globals.css";
export const metadata = {
  title: "BOUTIQUE 51 — الزمالك | Zamalek Designer Boutique (Demo)",
  description: "Demo store concept for BOUTIQUE 51, Zamalek designer concept boutique since 2011. Prices shown are estimated demo prices.",
};
export default function RootLayout({ children }) {
  return (<html lang="ar" dir="rtl"><body>{children}</body></html>);
}
