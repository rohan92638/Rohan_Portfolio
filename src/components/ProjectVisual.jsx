function VizFrame({ title, aside, children, note }) {
  return (
    <div className="viz">
      <div className="viz-bar">
        <span>{title}</span>
        <span>{aside}</span>
      </div>
      {children}
      <p className="viz-note">{note}</p>
    </div>
  );
}

function RagVisual() {
  return (
    <VizFrame
      title="DASHBOARD // DOCUMENT_UI"
      aside="PROJECT CAPTURE"
      note="Dashboard for document upload and document-based chat."
    >
      <figure className="cv-dashboard">
        <img
          src="/images/DocuMind AI Neon Dashboard-2.png"
          alt="DocuMind AI Intelligent Document Assistant Dashboard"
        />
      </figure>
    </VizFrame>
  );
}

function VisionVisual() {
  return (
    <VizFrame
      title="DASHBOARD // DETECTION_UI"
      aside="PROJECT CAPTURE"
      note="Dashboard for ladle tracking, smoke and fire detection, and wheel mould detection."
    >
      <figure className="cv-dashboard">
        <img
          src="/images/AI Industrial Vision Dashboard.png"
          alt="AI-Based Industrial Computer Vision Dashboard"
        />
      </figure>
    </VizFrame>
  );
}

function FinanceVisual() {
  return (
    <VizFrame
      title="DASHBOARD // FINANCE_UI"
      aside="PROJECT CAPTURE"
      note="Dashboard for transactions, spending categories, and the AI assistant."
    >
      <figure className="cv-dashboard">
        <img
          src="/images/Finance_Tracker Dashboard-3.png"
          alt="Smart AI Finance Tracker Dashboard"
        />
      </figure>
    </VizFrame>
  );
}

const visuals = {
  rag: RagVisual,
  vision: VisionVisual,
  finance: FinanceVisual,
};

export default function ProjectVisual({ kind }) {
  const Visual = visuals[kind];
  if (!Visual) return null;
  return <Visual />;
}
