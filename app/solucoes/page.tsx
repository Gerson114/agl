import { createPageMetadata } from "../lib/metadata";
import Solucoes from "../components/solucoes/solucoes";

export const metadata = createPageMetadata({
    title: "Soluções em Sistemas e Tráfego Pago | Chonnostech",
    description:
        "Conheça as soluções da Chonnostech: sistemas sob medida, automação e tráfego pago para sua empresa.",
    path: "/solucoes",
});

export default function SolucoesPage() {
    return <Solucoes headingLevel="h1" />;
}
