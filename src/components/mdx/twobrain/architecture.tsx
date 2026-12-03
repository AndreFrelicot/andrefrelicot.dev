import {
  Atom,
  Brain,
  Cpu,
  Database,
  FolderOpen,
  Puzzle,
  ScanSearch,
  ScanText,
  Settings,
  SquareTerminal,
  Workflow,
  Zap,
  Box,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties } from "react";
import { TwoBrainFigure } from "./figure";
import { type Kind, type TwoBrainLocale, pickCopy } from "./shared";
import styles from "./architecture.module.css";

// Convex at the centre: four clients subscribe to it in real time, workers
// subscribe to its jobs and write their progress back, AI services serve the
// embeddings and model calls. Packets carry the colour of the node they leave.

const CLIENT_ICONS: LucideIcon[] = [Puzzle, Atom, SquareTerminal, Box];
const CLIENT_SIGS = ["capture", "useQuery", "$ 2brain", "tools/call"];
const CAPABILITIES: { icon: LucideIcon; sig: string }[] = [
  { icon: Database, sig: "ctx.db" },
  { icon: FolderOpen, sig: "ctx.storage" },
  { icon: ScanSearch, sig: "vectorSearch" },
  { icon: Zap, sig: "query · mutation" },
  { icon: Workflow, sig: "jobs" },
  { icon: ScanText, sig: "tesseract.js" },
];

type Copy = {
  eyebrow: string;
  title: string;
  legend: [string, string, string, string];
  clients: [string, string, string, string];
  realtime: string;
  coreSub: string;
  capabilities: string[];
  subscribe: string;
  progress: string;
  workers: string;
  workerItems: [string, string];
  agentsSig: string;
  ai: string;
  aiItems: [string, string];
  aiLink: string;
  caption: string;
};

const COPY: Record<TwoBrainLocale, Copy> = {
  fr: {
    eyebrow: "architecture",
    title: "Un socle intégré, des clients réactifs",
    legend: ["clients", "Convex", "workers", "modèles IA"],
    clients: ["Extension Chrome", "Web React", "CLI", "MCP"],
    realtime: "temps réel",
    coreSub: "BaaS · source de vérité",
    capabilities: [
      "Base documentaire ACID",
      "Stockage de fichiers",
      "Index vectoriels + full-text",
      "Backend TypeScript réactif",
      "Workflows / jobs",
      "OCR images / PDF",
    ],
    subscribe: "abonnement aux jobs",
    progress: "progression / résultats",
    workers: "Workers externes",
    workerItems: ["Extraction", "Traitements IA"],
    agentsSig: "sessions locales",
    ai: "Services IA",
    aiItems: ["Embeddings · Reranking", "Jev via OpenRouter"],
    aiLink: "appels aux modèles",
    caption:
      "Convex réunit données, fichiers, recherche et backend réactif. Les workers s’abonnent aux jobs et publient leur progression. Schéma simplifié ; l’OCR est une fonction applicative exécutée dans Convex.",
  },
  en: {
    eyebrow: "architecture",
    title: "An integrated backend, reactive clients",
    legend: ["clients", "Convex", "workers", "AI models"],
    clients: ["Chrome extension", "React web app", "CLI", "MCP"],
    realtime: "real time",
    coreSub: "BaaS · source of truth",
    capabilities: [
      "ACID document database",
      "File storage",
      "Vector + full-text indexes",
      "Reactive TypeScript backend",
      "Workflows / jobs",
      "Image / PDF OCR",
    ],
    subscribe: "job subscription",
    progress: "progress / results",
    workers: "External workers",
    workerItems: ["Extraction", "AI processing"],
    agentsSig: "local sessions",
    ai: "AI services",
    aiItems: ["Embeddings · Reranking", "Jev via OpenRouter"],
    aiLink: "model calls",
    caption:
      "Convex brings together data, files, search and a reactive backend. Workers subscribe to jobs and report their progress. Simplified diagram; OCR is application logic running in Convex.",
  },
  es: {
    eyebrow: "arquitectura",
    title: "Un backend integrado, clientes reactivos",
    legend: ["clientes", "Convex", "procesos", "modelos de IA"],
    clients: ["Extensión de Chrome", "App web React", "CLI", "MCP"],
    realtime: "tiempo real",
    coreSub: "BaaS · fuente de verdad",
    capabilities: [
      "Base de documentos ACID",
      "Almacenamiento de archivos",
      "Índices vectoriales + texto completo",
      "Backend TypeScript reactivo",
      "Flujos de trabajo / tareas",
      "OCR de imágenes / PDF",
    ],
    subscribe: "suscripción a tareas",
    progress: "progreso / resultados",
    workers: "Procesos externos",
    workerItems: ["Extracción", "Procesamiento con IA"],
    agentsSig: "sesiones locales",
    ai: "Servicios de IA",
    aiItems: ["Embeddings · Reranking", "Jev vía OpenRouter"],
    aiLink: "llamadas a modelos",
    caption:
      "Convex reúne datos, archivos, búsqueda y un backend reactivo. Los workers se suscriben a las tareas e informan de su progreso. Esquema simplificado; el OCR es una función de la aplicación que se ejecuta en Convex.",
  },
  pt: {
    eyebrow: "arquitetura",
    title: "Um backend integrado, clientes reativos",
    legend: ["clientes", "Convex", "workers", "modelos de IA"],
    clients: ["Extensão do Chrome", "App web React", "CLI", "MCP"],
    realtime: "tempo real",
    coreSub: "BaaS · fonte da verdade",
    capabilities: [
      "Banco de documentos ACID",
      "Armazenamento de arquivos",
      "Índices vetoriais + texto completo",
      "Backend TypeScript reativo",
      "Fluxos de trabalho / tarefas",
      "OCR de imagens / PDF",
    ],
    subscribe: "assinatura de tarefas",
    progress: "progresso / resultados",
    workers: "Workers externos",
    workerItems: ["Extração", "Processamento com IA"],
    agentsSig: "sessões locais",
    ai: "Serviços de IA",
    aiItems: ["Embeddings · Reranking", "Jev via OpenRouter"],
    aiLink: "chamadas aos modelos",
    caption:
      "O Convex reúne dados, arquivos, busca e um backend reativo. Os workers assinam consultas de tarefas e informam seu progresso. Diagrama simplificado; o OCR é uma função da aplicação executada no Convex.",
  },
};

const vars = (values: Record<string, string | number>) =>
  values as CSSProperties;

function Packet({
  kind,
  delay = 0,
  reverse = false,
}: {
  kind: Kind;
  delay?: number;
  reverse?: boolean;
}) {
  return (
    <span
      className={styles.packet}
      data-kind={kind}
      data-reverse={reverse ? "true" : undefined}
      style={vars({ "--delay": `${String(delay)}s` })}
    />
  );
}

function NodeHead({
  kind,
  icon: Icon,
  name,
  sub,
}: {
  kind: Kind;
  icon: LucideIcon;
  name: string;
  sub?: string;
}) {
  return (
    <div className={styles.nodeHead}>
      <span className={styles.nodeIcon} data-kind={kind} aria-hidden="true">
        <Icon size={17} strokeWidth={1.6} />
      </span>
      <span className={styles.nodeText}>
        <span className={styles.nodeName}>{name}</span>
        {sub && <span className={styles.nodeSub}>{sub}</span>}
      </span>
    </div>
  );
}

export function TwoBrainArchitecture({ locale }: { locale?: TwoBrainLocale }) {
  const t = pickCopy(COPY, locale);
  return (
    <TwoBrainFigure
      number={1}
      eyebrow={t.eyebrow}
      title={t.title}
      legend={[
        { kind: "source", label: t.legend[0] },
        { kind: "wiki", label: t.legend[1] },
        { kind: "entity", label: t.legend[2] },
        { kind: "project", label: t.legend[3] },
      ]}
      caption={t.caption}
    >
      <div className={styles.arch}>
        <ul className={styles.clients}>
          {t.clients.map((name, i) => {
            const Icon = CLIENT_ICONS[i];
            return (
              <li key={name} className={styles.client} data-kind="source">
                <NodeHead
                  kind="source"
                  icon={Icon}
                  name={name}
                  sub={CLIENT_SIGS[i]}
                />
                <span className={styles.stub} aria-hidden="true">
                  <Packet kind="source" delay={i * 0.55} />
                </span>
              </li>
            );
          })}
        </ul>

        <div className={styles.bus}>
          <span className={styles.busLabel}>{t.realtime}</span>
          <span className={styles.busWire} aria-hidden="true">
            <Packet kind="source" delay={0.4} />
            <Packet kind="wiki" delay={1.6} reverse />
          </span>
        </div>

        <section className={styles.core} data-kind="wiki">
          <div className={styles.coreHead}>
            <span className={styles.coreIcon} aria-hidden="true">
              <Database size={22} strokeWidth={1.5} />
            </span>
            <span className={styles.nodeText}>
              <span className={styles.coreName}>Convex</span>
              <span className={styles.nodeSub}>{t.coreSub}</span>
            </span>
          </div>
          <ul className={styles.caps}>
            {CAPABILITIES.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <li
                  key={cap.sig}
                  className={styles.cap}
                  style={vars({ "--i": i })}
                >
                  <Icon
                    className={styles.capIcon}
                    size={15}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span className={styles.capText}>
                    <span>{t.capabilities[i]}</span>
                    <code className={styles.capSig}>{cap.sig}</code>
                  </span>
                  <span className={styles.capDot} aria-hidden="true" />
                </li>
              );
            })}
          </ul>
        </section>

        <div className={styles.right}>
          <div className={styles.workersWrap}>
            <div className={styles.lanes}>
              <div className={styles.lane} data-dir="out">
                <span className={styles.laneLabel}>{t.subscribe}</span>
                <span className={styles.laneWire} aria-hidden="true">
                  <Packet kind="wiki" delay={0.2} />
                </span>
              </div>
              <div className={styles.lane} data-dir="back">
                <span className={styles.laneLabel}>{t.progress}</span>
                <span className={styles.laneWire} aria-hidden="true">
                  <Packet kind="entity" delay={1.7} reverse />
                </span>
              </div>
            </div>
            <section className={styles.box} data-kind="entity">
              <NodeHead kind="entity" icon={Settings} name={t.workers} />
              <ul className={styles.items}>
                <li>
                  {t.workerItems[0]} <code>yt-dlp</code>
                </li>
                <li>{t.workerItems[1]}</li>
              </ul>
            </section>
          </div>
          <div className={styles.vlink} aria-hidden="true">
            <Packet kind="entity" delay={0.9} />
          </div>
          <section className={styles.box} data-kind="entity">
            <NodeHead
              kind="entity"
              icon={Brain}
              name="Claude / Codex"
              sub={t.agentsSig}
            />
          </section>
        </div>

        <div className={styles.aiCol}>
          <div className={styles.vlink} data-both="true">
            <span className={styles.vlinkLabel}>
              <span className={styles.narrowOnly}>Convex ⇄ </span>
              {t.aiLink}
            </span>
            <Packet kind="wiki" delay={0.3} />
            <Packet kind="project" delay={1.5} reverse />
          </div>
          <section className={styles.box} data-kind="project">
            <NodeHead kind="project" icon={Cpu} name={t.ai} />
            <ul className={styles.items}>
              <li>{t.aiItems[0]}</li>
              <li>{t.aiItems[1]}</li>
            </ul>
          </section>
        </div>
      </div>
    </TwoBrainFigure>
  );
}
