import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "SAIKRISHNA CHINTHA | Engineering Portfolio",
  description:
    "M.Tech Computer Science student at IIT Dharwad. Projects in compilers, systems and software engineering.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
