import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: {
    default: "Clear Cut Caulk | Melbourne Caulking Specialists",
    template: "%s | Clear Cut Caulk",
  },
  description:
    "Professional caulking and sealing across Melbourne. External aprons, internal wet areas, brick expansion joints, concrete control joints, residential and commercial work.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-background">
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
