import type { Metadata } from "next";
import "./globals.css";

const basePath = process.env.GITHUB_PAGES === "true" ? "/badstom" : "";

export const metadata: Metadata = {
  title: {
    default: "Стоматология «Ар-Ай»",
    template: "%s | Ар-Ай",
  },
  description: "Бюджетный сайт стоматологии «Ар-Ай»: услуги, цены, врачи, отзывы и контакты.",
  icons: {
    icon: `${basePath}/clinic-room.svg`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
