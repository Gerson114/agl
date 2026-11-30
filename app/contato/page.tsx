import { createPageMetadata } from "../lib/metadata";
import Contato from "../components/contato/contato";

export const metadata = createPageMetadata({
    title: "Contato e Orçamentos | Chonnostech",
    description:
        "Fale com a Chonnostech e solicite uma proposta de sistema sob medida, campanhas no Meta Ads ou criação de landing page.",
    path: "/contato",
});

export default function ContatoPage() {
    return <Contato headingLevel="h1" />;
}
