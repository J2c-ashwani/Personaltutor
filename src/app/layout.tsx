import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    template: "%s | Shabana Home Tuition",
    default: "Home Tuition in Singapura, North Bangalore | Maths & Science Tutor",
  },
  description: "Concept-based home and online tuition in Singapura, North Bangalore for Classes 1–10. Specializing in Maths, Science & Social Science. Request a call back today.",
  keywords: ["Home Tuition in Singapura", "Maths Tutor North Bangalore", "Science Tuition", "Online Tuition", "Private Tutor"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn(inter.className, "min-h-screen bg-background antialiased")}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Shabana Home Tuition",
              "image": "https://shabana-home-tuition.com/og-image.jpg", // Placeholder
              "url": "https://shabana-home-tuition.com",
              "telephone": "", // Intentionally empty as per privacy request
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Singapura Layout",
                "addressLocality": "North Bangalore",
                "addressRegion": "Karnataka",
                "postalCode": "560097",
                "addressCountry": "IN"
              },
              "priceRange": "₹₹",
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday"
                ],
                "opens": "09:00",
                "closes": "20:00"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 13.0722,
                "longitude": 77.5345
              }
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
