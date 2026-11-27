"use client";

import { useState } from "react";
import {
    FaChevronDown,
    FaFileSignature,
    FaGift,
    FaCreditCard,
    FaGlobe,
    FaKey,
} from "react-icons/fa";
import Reveal from "../ui/Reveal";
import Eyebrow from "../ui/Eyebrow";

const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif";
const FONT_BODY = "'Inter', sans-serif";
const FONT_MONO = "'JetBrains Mono', monospace";

const gruposEtapas = [
    {
        titulo: "Compra do sistema",
        itens: [
            {
                icone: FaFileSignature,
                titulo: "O sistema é seu após a entrega",
                resumo: "Na compra, você recebe a propriedade do sistema.",
                conteudo: "Após a conclusão e entrega do sistema comprado, o código e as funcionalidades são seus.",
            },
            {
                icone: FaGift,
                titulo: "2 primeiros meses de hospedagem e manutenção grátis",
                resumo: "Hospedagem e manutenção inclusas por dois meses após a entrega.",
                conteudo: "Após a entrega do sistema comprado, você conta com dois meses de hospedagem e manutenção sem custo adicional.",
            },
            {
                icone: FaCreditCard,
                titulo: "Após os 2 meses: R$ 100 por mês, se desejar continuar",
                resumo: "A continuidade da hospedagem com a Chonnostech é opcional.",
                conteudo: "Depois dos dois meses, você pode manter a hospedagem com a Chonnostech por R$ 100 por mês ou migrar o sistema para outro provedor.",
            },
            {
                icone: FaGlobe,
                titulo: "O que está incluído na mensalidade após a compra",
                resumo: "Hospedagem, manutenção, ajustes e novas funcionalidades.",
                conteudo: "A mensalidade de R$ 100 inclui hospedagem, manutenção de rotina, ajustes na interface e implementação de novas funcionalidades e regras de negócio.",
            },
        ],
    },
    {
        titulo: "Aluguel do sistema",
        itens: [
            {
                icone: FaKey,
                titulo: "Sistema sob medida por mensalidade",
                resumo: "A mensalidade começa em R$ 100 e varia conforme o sistema solicitado.",
                conteudo: "Você conta o que precisa e definimos o valor mensal de acordo com as funcionalidades e a complexidade do sistema. O aluguel começa em R$ 100 por mês. Nessa modalidade, a propriedade do sistema permanece com a Chonnostech.",
            },
            {
                icone: FaFileSignature,
                titulo: "Entrada de 50% do valor do aluguel",
                resumo: "O desenvolvimento começa após o pagamento da entrada.",
                conteudo: "Para começar a desenvolver o sistema alugado, você paga uma entrada equivalente a 50% do valor mensal do aluguel definido na proposta. Por exemplo: se o aluguel for R$ 100 por mês, a entrada será de R$ 50.",
            },
            {
                icone: FaGlobe,
                titulo: "O que está incluído no aluguel",
                resumo: "Hospedagem da Chonnostech, segurança e manutenção.",
                conteudo: "O aluguel inclui hospedagem na Chonnostech, cuidados de segurança e manutenção do sistema. Os serviços e limites aplicáveis serão detalhados na proposta.",
            },
            {
                icone: FaCreditCard,
                titulo: "Pagamento por Pix ou boleto",
                resumo: "Escolha a forma de pagamento da mensalidade.",
                conteudo: "A mensalidade pode ser paga por Pix ou boleto. As datas e demais condições de pagamento serão informadas na proposta.",
            },
        ],
    },
];

function ItemAcordeao({
    etapa,
    numero,
    aberto,
    onToggle,
}: {
    etapa: (typeof gruposEtapas)[number]["itens"][number];
    numero: number;
    aberto: boolean;
    onToggle: () => void;
}) {
    const Icone = etapa.icone;

    return (
        <div
            className={` border transition-colors duration-300 overflow-hidden ${
                aberto ? "border-[#1D4FE0] bg-[#1D4FE0]/5" : "border-slate-200 bg-white"
            }`}
        >
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={aberto}
                className="w-full flex items-center gap-5 p-6 text-left outline-none"
                style={{ WebkitTapHighlightColor: "transparent" }}
            >
                <span
                    className={`shrink-0 text-xs font-semibold w-8 h-8 flex items-center justify-center ${
                        aberto ? "bg-[#1D4FE0] text-white" : "bg-slate-100 text-slate-500"
                    }`}
                    style={{ fontFamily: FONT_MONO }}
                >
                    {String(numero).padStart(2, "0")}
                </span>

                <span
                    className={`shrink-0 hidden sm:flex items-center justify-center w-10 h-10 ${
                        aberto ? "bg-[#1D4FE0]/10" : "bg-slate-50"
                    }`}
                >
                    <Icone className={`text-lg ${aberto ? "text-[#1D4FE0]" : "text-slate-400"}`} />
                </span>

                <span className="flex-1 min-w-0">
                    <span
                        className="block text-base sm:text-lg font-semibold text-black tracking-tight"
                        style={{ fontFamily: FONT_DISPLAY }}
                    >
                        {etapa.titulo}
                    </span>
                    <span
                        className="block text-sm text-slate-500 mt-0.5"
                        style={{ fontFamily: FONT_BODY }}
                    >
                        {etapa.resumo}
                    </span>
                </span>

                <FaChevronDown
                    className={`shrink-0 text-slate-400 transition-transform duration-300 ${
                        aberto ? "rotate-180 text-[#1D4FE0]" : ""
                    }`}
                />
            </button>

            <div
                className={`grid transition-all duration-300 ease-in-out ${
                    aberto ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
            >
                <div className="overflow-hidden">
                    <p
                        className="px-6 pb-6 pl-19 sm:pl-21 text-slate-600 leading-relaxed text-sm sm:text-base"
                        style={{ fontFamily: FONT_BODY }}
                    >
                        {etapa.conteudo}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default function Funciona({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" } = {}) {
    const Heading = headingLevel;
    const [aberto, setAberto] = useState<string | null>("0-0");

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: gruposEtapas.flatMap((grupo) =>
            grupo.itens.map((etapa) => ({
                "@type": "Question",
                name: etapa.titulo,
                acceptedAnswer: {
                    "@type": "Answer",
                    text: etapa.conteudo,
                },
            }))
        ),
    };

    return (
        <section id="como-funciona" className="w-full py-20 px-4 bg-white">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <Reveal className="text-center mb-14 max-w-2xl mx-auto">
                <Eyebrow>Como Funciona</Eyebrow>
                <Heading
                    className="text-3xl sm:text-4xl md:text-5xl font-bold text-black tracking-tight leading-tight"
                    style={{ fontFamily: FONT_DISPLAY }}
                >
                    Do projeto pronto até a manutenção contínua
                </Heading>
                <div className="mt-5 mx-auto w-16 h-1.5 bg-[#1D4FE0]" />
                <p
                    className="mt-6 text-slate-600 text-lg leading-relaxed"
                    style={{ fontFamily: FONT_BODY }}
                >
                    Você pode comprar seu sistema e ter a propriedade dele ou alugar uma solução desenvolvida para sua empresa, pagando uma mensalidade. Confira como funciona cada opção.
                </p>
            </Reveal>

            <div className="max-w-3xl mx-auto flex flex-col gap-10">
                {gruposEtapas.map((grupo, grupoIndex) => (
                    <div key={grupo.titulo} className="flex flex-col gap-4">
                        <h3
                            className="text-xs font-semibold uppercase tracking-widest text-slate-400"
                            style={{ fontFamily: FONT_MONO }}
                        >
                            {grupo.titulo}
                        </h3>
                        {grupo.itens.map((etapa, itemIndex) => {
                            const key = `${grupoIndex}-${itemIndex}`;
                            return (
                                <Reveal key={etapa.titulo} delay={itemIndex * 80}>
                                    <ItemAcordeao
                                        etapa={etapa}
                                        numero={itemIndex + 1}
                                        aberto={aberto === key}
                                        onToggle={() => setAberto(aberto === key ? null : key)}
                                    />
                                </Reveal>
                            );
                        })}
                    </div>
                ))}
            </div>
        </section>
    );
}