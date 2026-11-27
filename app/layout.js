import "./globals.css";
import SiteFrame from "../components/SiteFrame";
import { SITE_CONTENT_DEFAULT as content } from "../backend/defaults";

export const metadata = {
  title: "Imvunwa Business Group Ltd",
  description:
    "Industrial manufacturing, machine repair, welding, product design, electrical, plumbing, and finishing services in Kigali, Rwanda."
};

export default function RootLayout({ children }) {

  return (
    <html lang="en">
      <body className="overflow-x-hidden bg-panel">
        <SiteFrame content={content}>{children}</SiteFrame>
      </body>
    </html>
  );
}
