// un layout enhrefure ttes les pages de hrefn dossier il persiste entres les navigations-
// il ne se recharge pas

import Link from "next/link";
import { ReactNode } from "react";
import Navbar from "../components/Navbar";

// src/app/layout.tsx

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  )
}