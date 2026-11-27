import { createPageMetadata } from "../lib/metadata";
import Link from "next/link";
import {
    FaCalendarCheck,
    FaClipboardList,
    FaFolderOpen,
    FaUsers,
    FaChartLine,
    FaListCheck,
} from "react-icons/fa6";
import type { IconType } from "react-icons";
import Demonstracao from "../components/demonstracao/demonstracao";
import Reveal from "../components/ui/Reveal";
import Eyebrow from "../components/ui/Eyebrow";

const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif";
const FONT_BODY = "'Inter', sans-serif";

export const metadata = createPageMetadata({
    title: "Sistemas Internos sob Medida | Chonnostech",
    description:
        "Sistemas sob medida para agendamentos, pedidos, tarefas, projetos, equipes e dashboards, de acordo com a rotina da sua empresa.",
    path: "/sistema",
});

interface Modulo {
    icone: IconType;
    titulo: string;
    descricao: string;
}

const modulos: Modulo[] = [
    {
        icone: FaCalendarCheck,
        titulo: "Agendamentos",
        descricao: "Organize horários, atendimentos e compromissos conforme a rotina do seu negócio.",
    },
    {
        icone: FaClipboardList,
        titulo: "Pedidos",
        descricao: "Registre e acompanhe pedidos e suas etapas em um só lugar.",
    },
    {
        icone: FaListCheck,
        titulo: "Tarefas",
        descricao: "Organize demandas, responsáveis, prioridades e prazos para acompanhar o trabalho.",
    },
    {
        icone: FaFolderOpen,
        titulo: "Projetos",
        descricao: "Acompanhe etapas, entregas e prazos dos projetos da sua empresa.",
    },
    {
        icone: FaUsers,
        titulo: "Equipe",
        descricao: "Usuários com permissões próprias: cada pessoa vê e mexe só no que precisa.",
    },
    {
        icone: FaChartLine,
        titulo: "Dashboards",
        descricao: "Indicadores e relatórios da operação reunidos para acompanhar resultados e tomar decisões.",
    },
];

export default function SistemaPage() {
    return (
        <>
            <section className="w-full py-20 px-4 bg-white">
                <Reveal className="max-w-3xl mx-auto text-center mb-14">
                    <Eyebrow>O sistema</Eyebrow>
                    <h1
                        className="text-3xl sm:text-4xl md:text-5xl font-bold text-black tracking-tight leading-tight"
                        style={{ fontFamily: FONT_DISPLAY }}
                    >
                        Um sistema para sua empresa, do jeito que você precisa
                    </h1>
                    <div className="mt-5 mx-auto w-16 h-1.5 bg-[#1D4FE0]" />
                    <p
                        className="mt-6 text-slate-600 text-lg leading-relaxed"
                        style={{ fontFamily: FONT_BODY }}
                    >
                        Desenvolvemos sistemas internos conforme a rotina da sua equipe: agendamentos, pedidos, tarefas, projetos, equipes e dashboards, conforme as necessidades do seu negócio.
                    </p>
                </Reveal>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {modulos.map((m, index) => {
                        const Icone = m.icone;
                        return (
                            <Reveal key={m.titulo} delay={index * 80}>
                                <div className="h-full flex flex-col gap-4 p-6 border border-slate-200 bg-white hover:border-blue-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                                    <div className="flex items-center justify-center w-11 h-11 bg-[#1D4FE0]/10">
                                        <Icone className="text-lg text-[#1D4FE0]" />
                                    </div>
                                    <h3
                                        className="text-base font-bold text-black tracking-tight"
                                        style={{ fontFamily: FONT_DISPLAY }}
                                    >
                                        {m.titulo}
                                    </h3>
                                    <p
                                        className="text-sm text-slate-600 leading-relaxed"
                                        style={{ fontFamily: FONT_BODY }}
                                    >
                                        {m.descricao}
                                    </p>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>
            </section>

            <section className="w-full bg-[#F5F6FA] px-4 py-20">
                <Reveal className="mx-auto mb-10 max-w-3xl text-center">
                    <Eyebrow>Compra ou aluguel</Eyebrow>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Escolha como ter seu sistema</h2>
                    <p className="mt-5 text-lg leading-relaxed text-slate-600">Você pode comprar seu sistema ou alugar uma solução desenvolvida para sua empresa. Veja como funciona cada opção.</p>
                </Reveal>
                <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
                    <Reveal className="h-full">
                        <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-7 sm:p-8">
                            <h3 className="text-2xl font-bold text-slate-900">Comprar o sistema</h3>
                            <p className="mt-3 leading-relaxed text-slate-600">Um sistema desenvolvido de acordo com as necessidades da sua empresa, com código e funcionalidades seus após a entrega.</p>
                            <ul className="mt-6 flex-1 space-y-3 text-sm leading-relaxed text-slate-700">
                                <li>• O escopo e o investimento da compra são definidos em uma proposta, conforme as funcionalidades e a complexidade do projeto.</li>
                                <li>• Após a entrega, o código e as funcionalidades do sistema pertencem a você.</li>
                                <li>• Os dois primeiros meses de hospedagem e manutenção estão incluídos sem custo adicional.</li>
                                <li>• Após esse período, você pode continuar com a hospedagem e manutenção da Chonnostech por R$ 100 por mês ou migrar o sistema para outro provedor.</li>
                                <li>• Na continuidade com a Chonnostech, a mensalidade inclui manutenção de rotina, ajustes na interface e implementação de novas funcionalidades e regras de negócio.</li>
                            </ul>
                        </div>
                    </Reveal>
                    <Reveal delay={90} className="h-full">
                        <div className="flex h-full flex-col rounded-xl border border-blue-200 bg-white p-7 sm:p-8">
                            <h3 className="text-2xl font-bold text-slate-900">Alugar o sistema</h3>
                            <p className="mt-3 leading-relaxed text-slate-600">Um sistema desenvolvido para as necessidades da sua empresa, disponível por uma mensalidade definida conforme o projeto.</p>
                            <ul className="mt-6 flex-1 space-y-3 text-sm leading-relaxed text-slate-700">
                                <li>• Você apresenta o que precisa, e a mensalidade é definida na proposta conforme as funcionalidades e a complexidade do sistema.</li>
                                <li>• O aluguel começa em R$ 100 por mês. O valor pode variar de acordo com o projeto solicitado.</li>
                                <li>• Para iniciar o desenvolvimento, é necessário pagar uma entrada equivalente a 50% do valor mensal do aluguel.</li>
                                <li>• A mensalidade inclui hospedagem na Chonnostech, cuidados de segurança e manutenção, conforme as condições da proposta.</li>
                                <li>• Na modalidade de aluguel, o sistema permanece de propriedade da Chonnostech.</li>
                                <li>• A mensalidade pode ser paga por Pix ou boleto, nas condições informadas na proposta.</li>
                            </ul>
                            <p className="mt-5 rounded-lg bg-blue-50 p-4 text-sm text-slate-700">Por exemplo: para um aluguel de R$ 100 por mês, a entrada é de R$ 50.</p>
                        </div>
                    </Reveal>
                </div>
                <div className="mt-8 flex flex-wrap justify-center gap-5 text-center">
                    <Link href="/como-funciona" className="font-semibold text-[#1D4FE0] hover:underline">Ver todas as condições →</Link>
                    <Link href="/contato" className="font-semibold text-[#1D4FE0] hover:underline">Solicitar uma proposta →</Link>
                </div>
            </section>

            <Demonstracao />

            <section className="w-full py-20 px-4 bg-white">
                <Reveal className="max-w-3xl mx-auto text-center">
                    <Eyebrow>Para quem é</Eyebrow>
                    <h2
                        className="text-3xl sm:text-4xl md:text-5xl font-bold text-black tracking-tight leading-tight"
                        style={{ fontFamily: FONT_DISPLAY }}
                    >
                        Mais clareza para as decisões da sua empresa
                    </h2>
                    <div className="mt-5 mx-auto w-16 h-1.5 bg-[#1D4FE0]" />
                    <p
                        className="mt-6 text-slate-600 text-lg leading-relaxed"
                        style={{ fontFamily: FONT_BODY }}
                    >
                        Reúna informações que hoje estão em planilhas e conversas. Um sistema interno pode organizar tarefas, responsabilidades e etapas do trabalho, para que a equipe acompanhe a operação em um só lugar.
                    </p>
                    <Link
                        href="/contato"
                        className="mt-8 inline-flex items-center justify-center gap-2 bg-[#1D4FE0] hover:bg-[#1640C2] text-white font-semibold text-sm sm:text-base px-9 py-3.5 shadow-lg hover:shadow-xl transition-all duration-200"
                        style={{ fontFamily: FONT_BODY }}
                    >
                        Contar o que preciso
                    </Link>
                </Reveal>
            </section>
        </>
    );
}
