import type { Metadata } from "next";
import "./globals.css";

// components
import { Sidebar } from "@/components/Sidebar/Sidebar";

export const metadata: Metadata = {
    title: "Oficina Comissão",
    description: "Sistema de controle de comissão de mecânicos",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="pt-BR">
            <body>
                <Sidebar />
                {children}
            </body>
        </html>
    );
}
