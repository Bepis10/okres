import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Asistente Virtual | UNSO",
  description: "Asistente académico — Universidad Nacional Raúl Scalabrini Ortiz",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={inter.className}>
      <body style={{ height: "100vh", overflow: "hidden" }}>{children}</body>
    </html>
  );
}
