import "./globals.css";

export const metadata = {
  title: "KHONSUM",
  description: "KHONSUM — Ranked Feed",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
