export default function ArchDiagram() {
  const box = (x: number, y: number, t: string) => (<g><rect x={x} y={y} width="96" height="44" rx="8" fill="var(--panel)" stroke="var(--line)" /><text x={x + 48} y={y + 27} textAnchor="middle" fontSize="12" fill="var(--ink)" fontFamily="var(--font-mono)">{t}</text></g>);
  return (
    <svg viewBox="0 0 440 240" role="img" className="w-full h-auto" width="440" height="240">
      <title>Payment flow: client calls Spring Boot API, which writes to PostgreSQL and publishes to Kafka</title>
      <g fill="none" stroke="var(--sig)" strokeWidth="1.5" className="flow">
        <path d="M106 52 H172" /><path d="M268 52 H334" /><path d="M220 74 V148" /><path d="M268 170 H334" />
      </g>
      {box(10, 30, "Client")}{box(172, 30, "Spring API")}{box(334, 30, "Kafka")}
      {box(172, 148, "PostgreSQL")}{box(334, 148, "Consumer")}
      <text x="220" y="116" fontSize="10" fill="var(--mute)" fontFamily="var(--font-mono)" textAnchor="start" dx="8">Idempotency-Key</text>
    </svg>
  );
}
