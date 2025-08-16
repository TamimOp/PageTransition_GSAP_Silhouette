import Navbar from "@/components/Navbar";
import "./globals.css";
import PageTransition from "@/components/PageTransition";

export const metadata = {
  title: "Silhouette",
  description: "A creative portfolio showcasing the work of a designer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <PageTransition>
          <Navbar />
          {children}
        </PageTransition>
      </body>
    </html>
  );
}
