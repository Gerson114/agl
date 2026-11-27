import Link from "next/link";
import { FaBullseye, FaChartLine, FaMagnifyingGlassChart, FaLaptopCode, FaArrowPointer, FaWhatsapp, FaMeta } from "react-icons/fa6";
import Reveal from "../components/ui/Reveal";
import Eyebrow from "../components/ui/Eyebrow";
import { createPageMetadata } from "../lib/metadata";

export const metadata = createPageMetadata({
    title: "Meta Ads e Landing Pages | Chonnostech",
    description: "Gestão de tráfego pago no Instagram e Facebook com Meta Ads e criação de landing pages para gerar oportunidades para sua empresa.",
    path: "/trafego-pago",
});

const servicos = [
    { icone: FaBullseye, titulo: "Estratégia e público", descricao: "Definimos objetivos, públicos e orçamento de acordo com a oferta e o momento do seu negócio." },
    { icone: FaMeta, titulo: "Campanhas no Meta Ads", descricao: "Planejamos e gerenciamos anúncios no Instagram e Facebook para alcançar pessoas relevantes para sua empresa." },
    { icone: FaArrowPointer, titulo: "Anúncios e criativos", descricao: "Preparamos mensagens e direcionamentos para os anúncios de acordo com a campanha e o público." },
    { icone: FaLaptopCode, titulo: "Landing pages", descricao: "Criamos páginas focadas em apresentar sua oferta e facilitar o contato ou a solicitação de orçamento." },
    { icone: FaMagnifyingGlassChart, titulo: "Mensuração", descricao: "Configuramos o acompanhamento de eventos e conversões aplicáveis ao projeto, incluindo o Pixel da Meta quando necessário." },
    { icone: FaChartLine, titulo: "Análise e otimização", descricao: "Acompanhamos os indicadores e ajustamos campanhas para aprimorar o uso do investimento ao longo do tempo." },
];

const etapas = [
    { numero: "01", titulo: "Entender", descricao: "Conversamos sobre sua empresa, sua oferta e os objetivos da campanha." },
    { numero: "02", titulo: "Planejar", descricao: "Definimos público, investimento, anúncios e o destino dos cliques." },
    { numero: "03", titulo: "Colocar no ar", descricao: "Preparamos a campanha e, quando fizer parte do projeto, a landing page." },
    { numero: "04", titulo: "Acompanhar", descricao: "Analisamos os resultados e fazemos ajustes conforme os dados disponíveis." },
];

export default function TrafegoPagoPage() {
    return (
        <>
            <section className="bg-[#0B1120] px-6 py-20 text-white sm:py-24">
                <div className="mx-auto max-w-5xl">
                    <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-[#BFD7FF]">Meta Ads · Landing pages</p>
                    <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                        Anúncios que levam seu negócio mais longe.
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
                        Criamos e gerenciamos campanhas no Instagram e Facebook e desenvolvemos landing pages para apresentar sua oferta e gerar oportunidades de contato.
                    </p>
                    <Link href="/contato" className="mt-8 inline-flex bg-[#1D4FE0] px-8 py-4 font-semibold text-white transition-colors hover:bg-[#1640C2]">
                        Conversar sobre minha campanha
                    </Link>
                </div>
            </section>
            <section className="bg-white px-4 py-20">
                <Reveal className="mx-auto mb-12 max-w-3xl text-center">
                    <Eyebrow>O que fazemos</Eyebrow>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Da campanha à página de destino</h2>
                    <p className="mt-5 text-lg leading-relaxed text-slate-600">Uma presença alinhada em cada etapa, do anúncio até o contato com sua empresa.</p>
                </Reveal>
                <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {servicos.map(({ icone: Icone, titulo, descricao }, index) => (
                        <Reveal key={titulo} delay={index * 90} className="h-full">
                            <div className="h-full rounded-xl border border-slate-200 bg-white p-7 transition-colors hover:border-blue-300">
                                <Icone className="mb-5 text-2xl text-[#1D4FE0]" />
                                <h3 className="font-bold text-slate-900">{titulo}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-slate-600">{descricao}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>
            <section className="bg-[#F8F9FC] px-4 py-20">
                <Reveal className="mx-auto mb-12 max-w-3xl text-center">
                    <Eyebrow>Como trabalhamos</Eyebrow>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Uma estratégia alinhada ao seu negócio</h2>
                </Reveal>
                <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {etapas.map(({ numero, titulo, descricao }, index) => (
                        <Reveal key={titulo} delay={index * 90} className="h-full">
                            <div className="h-full rounded-xl border border-slate-200 bg-white p-7">
                                <span className="mb-5 block text-sm font-bold text-[#1D4FE0]">{numero}</span>
                                <h3 className="font-bold text-slate-900">{titulo}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-slate-600">{descricao}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
                <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-slate-600">O escopo do serviço e a verba para anúncios são definidos de acordo com os objetivos de cada projeto.</p>
            </section>
            <section className="bg-white px-4 py-20 text-center">
                <Reveal className="mx-auto max-w-2xl">
                    <FaWhatsapp className="mx-auto mb-5 text-3xl text-[#1D4FE0]" />
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">Vamos divulgar sua empresa?</h2>
                    <p className="mt-4 text-lg leading-relaxed text-slate-600">Conte o que você quer divulgar e vamos conversar sobre uma campanha ou landing page para o seu negócio.</p>
                    <Link href="/contato" className="mt-8 inline-flex bg-[#1D4FE0] px-8 py-4 font-semibold text-white transition-colors hover:bg-[#1640C2]">Solicitar proposta</Link>
                </Reveal>
            </section>
        </>
    );
}
