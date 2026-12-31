// The three architectures, drawn from each project's README.

function Node({ x, y, w = 120, title, sub, hot, ty }: { x: number; y: number; w?: number; title: string; sub?: string; hot?: boolean; ty?: number }) {
  return (
    <g className={hot ? 'node node--hot' : 'node'}>
      <rect x={x} y={y} width={w} height={56} rx={12} />
      {sub ? (
        <>
          <text x={x + 14} y={y + 24}>{title}</text>
          <text className="sub" x={x + 14} y={y + 43}>{sub}</text>
        </>
      ) : (
        <text x={x + 14} y={ty ?? y + 33}>{title}</text>
      )}
    </g>
  );
}

const E = ({ d, hot }: { d: string; hot?: boolean }) => <path className={hot ? 'edge edge--hot' : 'edge'} d={d} />;

export function IssuePilotDiagram({ label }: { label: string }) {
  return (
    <svg className="flow" viewBox="0 0 700 380" role="img" aria-label={label}>
      <E d="M130 68 H160 V190 H190" hot /><E d="M130 190 H190" />
      <E d="M250 162 V96" /><E d="M310 190 H370" hot />
      <E d="M250 218 V290" />
      <E d="M490 190 H550" hot />
      <E d="M430 218 V318 H550" hot />
      <Node x={10} y={40} title="github" sub="issue webhook" />
      <Node x={10} y={162} title="browser" sub="next.js" />
      <Node x={190} y={162} title="server" sub="go" hot />
      <Node x={190} y={40} title="postgres" sub="runs, costs" />
      <Node x={190} y={290} title="redis" sub="queue" />
      <Node x={370} y={162} title="workers" sub="check patch" hot />
      <Node x={550} y={162} w={140} title="claude agent" sub="own sandbox" hot />
      <Node x={550} y={290} w={140} title="pull request" sub="a person merges" hot />
    </svg>
  );
}

export function HireReadyDiagram({ label }: { label: string }) {
  return (
    <svg className="flow" viewBox="0 0 700 380" role="img" aria-label={label}>
      <E d="M130 190 H140" hot /><E d="M260 190 H280" hot />
      <E d="M200 218 V300" />
      <E d="M400 190 H415 V58 H430" /><E d="M400 190 H415 V158 H430" hot /><E d="M400 190 H415 V258 H430" />
      <E d="M550 158 H575" hot /><E d="M490 286 V310" />
      <Node x={10} y={162} title="browser" />
      <Node x={140} y={162} title="web" sub="next.js" />
      <Node x={280} y={162} title="api" sub="go, gin" hot />
      <Node x={140} y={300} w={140} title="voice" sub="whisper, kokoro" />
      <Node x={430} y={30} title="postgres" />
      <Node x={430} y={130} title="runner" sub="go" hot />
      <Node x={575} y={130} w={115} title="sandbox" sub="no network" hot />
      <Node x={430} y={230} title="brain" sub="langgraph" />
      <Node x={430} y={310} title="ollama" sub="qwen3 4b, gpu" />
    </svg>
  );
}

export function SupportDiagram({ label }: { label: string }) {
  return (
    <svg className="flow" viewBox="0 0 760 380" role="img" aria-label={label}>
      <E d="M130 68 H160" /><E d="M280 68 H310" /><E d="M430 68 H460" hot />
      <E d="M580 68 H595 V38 H610" /><E d="M580 68 H595 V108 H610" hot />
      <E d="M220 96 V170" /><E d="M160 198 H130" />
      <E d="M220 226 V318 H310" /><E d="M430 318 H460" />
      <E d="M370 290 V96" hot />
      <Node x={10} y={40} title="customer" />
      <Node x={160} y={40} title="service" sub="fastapi, slos" />
      <Node x={310} y={40} title="router" sub="knn, auto" hot />
      <Node x={460} y={40} title="gateway" sub="retry, fallback" hot />
      <Node x={610} y={10} w={140} title="gemini" />
      <Node x={610} y={80} w={140} title="vllm" sub="rtx 3050" hot />
      <Node x={160} y={170} title="agent" sub="16 tools" />
      <Node x={10} y={170} title="sqlite" />
      <Node x={310} y={290} title="evals" sub="114 tasks" hot />
      <Node x={460} y={290} title="ci gate" sub="promote or not" />
    </svg>
  );
}
