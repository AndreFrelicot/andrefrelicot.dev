import {
  ArrowRight,
  Check,
  FileText,
  Lock,
  NotebookPen,
  UserRound,
} from "lucide-react";
import type { CSSProperties } from "react";
import { TwoBrainFigure } from "./figure";
import { Chip, type TwoBrainLocale, pickCopy } from "./shared";
import styles from "./consolidation.module.css";

// The "dream" cycle, played as one 12-second loop: passages light up in two
// sources, the proposal applies them as a before/after diff with citations,
// a human approves, and the published version takes the change. Text is drawn
// as the grey bars of a skeleton, so the figure needs no sample content.

type Copy = {
  eyebrow: string;
  title: string;
  columns: [string, string, string];
  source: string;
  proposal: string;
  protectedNote: string;
  passages: string;
  refs: [string, string];
  reviewer: string;
  reject: string;
  approve: string;
  published: string;
  steps: [string, string, string];
  caption: string;
};

const COPY: Record<TwoBrainLocale, Copy> = {
  fr: {
    eyebrow: "le « rêve »",
    title: "Consolider, avec des preuves",
    columns: ["Sources", "Proposition", "Validation"],
    source: "Source",
    proposal: "Synthèse enrichie",
    protectedNote: "contribution personnelle · protégée",
    passages: "Passages justificatifs",
    refs: ["Extrait de Source A", "Extrait de Source B"],
    reviewer: "Revue humaine",
    reject: "Refuser",
    approve: "Valider",
    published: "Version publiée",
    steps: ["Comparer", "Vérifier", "Valider"],
    caption:
      "Des passages sources à une proposition, puis à une version validée. Illustration conceptuelle du parcours de consolidation.",
  },
  en: {
    eyebrow: "“dreaming”",
    title: "Evidence-based consolidation",
    columns: ["Sources", "Proposal", "Approval"],
    source: "Source",
    proposal: "Enriched summary",
    protectedNote: "personal contribution · protected",
    passages: "Supporting passages",
    refs: ["Excerpt from Source A", "Excerpt from Source B"],
    reviewer: "Human review",
    reject: "Reject",
    approve: "Approve",
    published: "Published version",
    steps: ["Compare", "Verify", "Approve"],
    caption:
      "From source passages to a proposal, then to an approved version. A conceptual illustration of the consolidation process.",
  },
  es: {
    eyebrow: "el «sueño»",
    title: "Consolidar con evidencias",
    columns: ["Fuentes", "Propuesta", "Validación"],
    source: "Fuente",
    proposal: "Síntesis enriquecida",
    protectedNote: "aportación personal · protegida",
    passages: "Pasajes de respaldo",
    refs: ["Extracto de la fuente A", "Extracto de la fuente B"],
    reviewer: "Revisión humana",
    reject: "Rechazar",
    approve: "Validar",
    published: "Versión publicada",
    steps: ["Comparar", "Verificar", "Validar"],
    caption:
      "De los pasajes de las fuentes a una propuesta y después a una versión validada. Ilustración conceptual del proceso de consolidación.",
  },
  pt: {
    eyebrow: "o “sonho”",
    title: "Consolidar com evidências",
    columns: ["Fontes", "Proposta", "Validação"],
    source: "Fonte",
    proposal: "Síntese enriquecida",
    protectedNote: "contribuição pessoal · protegida",
    passages: "Trechos de apoio",
    refs: ["Trecho da fonte A", "Trecho da fonte B"],
    reviewer: "Revisão humana",
    reject: "Recusar",
    approve: "Validar",
    published: "Versão publicada",
    steps: ["Comparar", "Verificar", "Validar"],
    caption:
      "Dos trechos das fontes a uma proposta e, depois, a uma versão validada. Ilustração conceitual do processo de consolidação.",
  },
};

const w = (width: number) => ({ "--w": `${String(width)}%` }) as CSSProperties;

/** A line of skeleton text. */
function Bar({ width }: { width: number }) {
  return <span className={styles.bar} style={w(width)} />;
}

function SourceCard({
  label,
  cite,
  passage,
}: {
  label: string;
  cite: 1 | 2;
  passage: number;
}) {
  // `passage` is the index of the highlighted line among six.
  const widths =
    cite === 1 ? [92, 78, 64, 88, 70, 54] : [84, 90, 58, 76, 86, 62];
  return (
    <article className={styles.card}>
      <header className={styles.cardHead}>
        <FileText size={16} strokeWidth={1.6} aria-hidden="true" />
        <span className={styles.cardTitle}>{label}</span>
        <Chip kind="source">source</Chip>
      </header>
      <div className={styles.lines} aria-hidden="true">
        {widths.map((width, i) =>
          i === passage ? (
            <span key={width} className={styles.passage} data-cite={cite}>
              <Bar width={width} />
              <span className={styles.cite}>[{cite}]</span>
            </span>
          ) : (
            <Bar key={width} width={width} />
          ),
        )}
      </div>
    </article>
  );
}

export function TwoBrainConsolidation({ locale }: { locale?: TwoBrainLocale }) {
  const t = pickCopy(COPY, locale);
  return (
    <TwoBrainFigure
      number={2}
      eyebrow={t.eyebrow}
      title={t.title}
      caption={t.caption}
    >
      <div className={styles.flow}>
        {/* 1 · Sources */}
        <section className={styles.col}>
          <div className={styles.colHead}>
            <span className={styles.colNo}>01</span>
            {t.columns[0]}
          </div>
          <div className={styles.stack}>
            <SourceCard label={`${t.source} A`} cite={1} passage={2} />
            <SourceCard label={`${t.source} B`} cite={2} passage={4} />
          </div>
        </section>

        <div className={styles.arrow} data-step="1" aria-hidden="true">
          <span className={styles.packet} />
          <ArrowRight
            className={styles.arrowHead}
            size={16}
            strokeWidth={1.6}
          />
        </div>

        {/* 2 · Proposal: a before/after diff with citations */}
        <section className={styles.col}>
          <div className={styles.colHead}>
            <span className={styles.colNo}>02</span>
            {t.columns[1]}
          </div>
          <article className={styles.card}>
            <header className={styles.cardHead}>
              <NotebookPen size={16} strokeWidth={1.6} aria-hidden="true" />
              <span className={styles.cardTitle}>{t.proposal}</span>
              <Chip kind="wiki">wiki</Chip>
            </header>
            <div className={styles.diff} aria-hidden="true">
              <span className={styles.row}>
                <span className={styles.gutter} />
                <Bar width={90} />
              </span>
              <span className={styles.row}>
                <span className={styles.gutter} />
                <Bar width={72} />
              </span>
              <span className={styles.row} data-op="del">
                <span className={styles.gutter}>−</span>
                <Bar width={80} />
              </span>
              <span className={styles.row} data-op="add" data-cite="1">
                <span className={styles.gutter}>+</span>
                <Bar width={74} />
                <span className={styles.cite}>[1]</span>
              </span>
              <span className={styles.row} data-op="add" data-cite="2">
                <span className={styles.gutter}>+</span>
                <Bar width={62} />
                <span className={styles.cite}>[2]</span>
              </span>
              <span className={styles.row}>
                <span className={styles.gutter} />
                <Bar width={84} />
              </span>
            </div>
            <div className={styles.protectedNote}>
              <Lock size={12} strokeWidth={1.8} aria-hidden="true" />
              <span>{t.protectedNote}</span>
            </div>
          </article>
          <div className={styles.refs}>
            <span className={styles.refsHead}>{t.passages}</span>
            <ol>
              <li data-cite="1">
                <span className={styles.refNo}>[1]</span>
                {t.refs[0]}
              </li>
              <li data-cite="2">
                <span className={styles.refNo}>[2]</span>
                {t.refs[1]}
              </li>
            </ol>
          </div>
        </section>

        <div className={styles.arrow} data-step="2" aria-hidden="true">
          <span className={styles.packet} />
          <ArrowRight
            className={styles.arrowHead}
            size={16}
            strokeWidth={1.6}
          />
        </div>

        {/* 3 · Approval */}
        <section className={styles.col}>
          <div className={styles.colHead}>
            <span className={styles.colNo}>03</span>
            {t.columns[2]}
          </div>
          <div className={styles.review}>
            <span className={styles.reviewer} aria-hidden="true">
              <UserRound size={26} strokeWidth={1.5} />
              <span className={styles.check}>
                <Check size={12} strokeWidth={2.6} />
              </span>
            </span>
            <span className={styles.reviewLabel}>{t.reviewer}</span>
            <span className={styles.buttons} aria-hidden="true">
              <span className={styles.reject}>{t.reject}</span>
              <span className={styles.approve}>{t.approve}</span>
            </span>
          </div>
          <div className={styles.down} aria-hidden="true" />
          <article className={`${styles.card} ${styles.published}`}>
            <header className={styles.cardHead}>
              <FileText size={16} strokeWidth={1.6} aria-hidden="true" />
              <span className={styles.cardTitle}>{t.published}</span>
              <span className={styles.version}>v2</span>
            </header>
            <div className={styles.lines} aria-hidden="true">
              <Bar width={90} />
              <Bar width={72} />
              <span className={styles.merged}>
                <Bar width={74} />
              </span>
              <span className={styles.merged}>
                <Bar width={62} />
              </span>
              <Bar width={84} />
            </div>
          </article>
        </section>
      </div>

      <ol className={styles.steps}>
        {t.steps.map((step, i) => (
          <li key={step} data-step={i + 1}>
            <span className={styles.stepBar} aria-hidden="true" />
            {step}
          </li>
        ))}
      </ol>
    </TwoBrainFigure>
  );
}
