import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../styles/globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "วัดอยู่ดีบำรุงธรรม",
  description:
    "สถานที่ฝึกฝนจิตใจ เจริญวิปัสสนากรรมฐาน และปฏิบัติธรรมเพื่อความสงบสุขภายใน",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <head>
        {/* Use static favicon from public/logo.png */}
        <link rel="icon" type="image/png" href="/logo.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
