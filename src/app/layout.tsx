import type { Metadata, Viewport } from "next";
import { Noto_Sans_KR, Noto_Sans_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import { RootLayout } from "@/page/layout/root-layout";
import { ReactGrabInit } from "@/lib/components/react-grab-init";
import { SandboxBridge } from "@/lib/components/sandbox-bridge";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
});

const notoSansMono = Noto_Sans_Mono({
  variable: "--font-noto-sans-mono",
  subsets: ["latin"],
});

// Disable prerendering for all pages
export const dynamic = "force-dynamic";

// Set maximum execution time for server actions and routes (5 minutes)
export const maxDuration = 300;

// Viewport settings - prevent zoom on mobile input focus
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

/**
 * SEO & Open Graph Metadata
 *
 * TODO: Customize these values for your service
 * 아래 값들을 귀하의 서비스에 맞게 수정하세요
 *
 * metadataBase는 헤더에서 hostname을 가져와 동적으로 설정됩니다
 */
export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const hostname = headersList.get("host") || "localhost:3000";
  const protocol = "https";

  return {
    metadataBase: new URL(`${protocol}://${hostname}`),

    title: {
      default: "철거119 - 전문 철거 및 해체 서비스",
      template: "%s | 철거119", // Page titles will be "Page Title | 철거119"
    },
    description:
      "20년 경력의 전문 철거 업체. 건물 철거, 인테리어 철거, 금속 해체, 폐기물 처리까지. 안전하고 신속한 철거 서비스를 제공합니다.",

    // Open Graph metadata for social sharing
    openGraph: {
      type: "website",
      locale: "ko_KR",
      title: "철거119 - 전문 철거 및 해체 서비스",
      description:
        "20년 경력의 전문 철거 업체. 건물 철거, 인테리어 철거, 금속 해체, 폐기물 처리까지. 안전하고 신속한 철거 서비스를 제공합니다.",
      siteName: "철거119",
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: "철거119 - 전문 철거 및 해체 서비스",
        },
      ],
    },

    // Twitter Card metadata
    twitter: {
      card: "summary_large_image",
      title: "철거119 - 전문 철거 및 해체 서비스",
      description:
        "20년 경력의 전문 철거 업체. 건물 철거, 인테리어 철거, 금속 해체, 폐기물 처리까지. 안전하고 신속한 철거 서비스를 제공합니다.",
      images: ["/og.png"],
    },

    // Additional metadata
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${notoSansKr.variable} ${notoSansMono.variable} antialiased`}
      >
        <RootLayout>{children}</RootLayout>
        <ReactGrabInit />
        <SandboxBridge />
      </body>
    </html>
  );
}
