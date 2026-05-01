import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "CampusLint | Smart Campus Management & Attendance System",
    description: "Modernize your school or university with CampusLint. Automate attendance using Biometrics, RFID & GPS. Real-time dashboards, parent alerts, and cloud-native scalability.",
    keywords: ["campus management system", "school attendance software", "biometric attendance for schools", "RFID student tracking", "education SaaS", "university dashboard"],
    openGraph: {
        title: "CampusLint - The Future of Campus Operations",
        description: "Unify your campus operations with AI-powered insights, automated alerts, and seamless hardware integration.",
        url: "https://campuslint.com",
        siteName: "CampusLint",
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "CampusLint | Smart Campus Management",
        description: "Automate attendance using Biometrics, RFID & GPS. Built for modern institutions.",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="antialiased h-full">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Matangi:wght@300..900&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&family=Sanchez:ital@0;1&display=swap" rel="stylesheet" />
            </head>
            <body className="min-h-full flex flex-col">{children}</body>
        </html>
    );
}
