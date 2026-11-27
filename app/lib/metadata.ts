import type { Metadata } from "next";

interface PageMetadata {
    title: string;
    description: string;
    path: string;
}

export function createPageMetadata({ title, description, path }: PageMetadata): Metadata {
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            type: "website",
            locale: "pt_BR",
            siteName: "Chonnostech",
            url: path,
            title,
            description,
            images: [{
                url: "/og-image.jpg",
                width: 1200,
                height: 630,
                alt: "Chonnostech — Sistemas sob medida e tráfego pago",
            }],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: ["/twitter-image.jpg"],
        },
    };
}

export const homeMetadata = createPageMetadata({
    title: "Criação de Sistemas e Tráfego Pago | Chonnostech",
    description:
        "Sistemas para agendamentos, pedidos, tarefas, projetos, equipes e dashboards, além de Meta Ads e criação de landing pages.",
    path: "/",
});
