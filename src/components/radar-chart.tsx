type RadarChartProps = {
  title?: string;
  values: Record<string, number>;
  labels: Record<string, string>;
  max: number;
  theme: "bleach" | "gachiakuta" | "hunter" | "avatar" | "fire-force";
};

const palette = {
  bleach: { line: "#9cc9ff", fill: "rgba(90,155,255,.22)", glow: "rgba(90,155,255,.28)" },
  gachiakuta: { line: "#ef654d", fill: "rgba(239,101,77,.22)", glow: "rgba(239,101,77,.25)" },
  hunter: { line: "#79dfc7", fill: "rgba(70,190,160,.20)", glow: "rgba(70,190,160,.24)" },
  avatar: { line: "#72d6a0", fill: "rgba(72,190,125,.20)", glow: "rgba(72,190,125,.24)" },
  "fire-force": { line: "#ffad58", fill: "rgba(255,145,55,.20)", glow: "rgba(255,145,55,.24)" },
};

export function RadarChart({ title = "Perfil de atributos", values, labels, max, theme }: RadarChartProps) {
  const keys = Object.keys(labels);
  if (keys.length < 3) return null;
  const paletteForTheme = palette[theme];
  const cx = 180, cy = 145, radius = 94, labelRadius = 128;
  const point = (index: number, value: number, scale: number) => {
    const angle = -Math.PI / 2 + (Math.PI * 2 * index) / keys.length;
    const distance = radius * scale;
    return [cx + Math.cos(angle) * distance, cy + Math.sin(angle) * distance] as const;
  };
  const polygon = (scale: number) => keys.map((key, i) => point(i, 0, scale).join(",")).join(" ");
  const dataPolygon = keys.map((key, i) => point(i, 0, Math.max(0, Math.min(max, Number(values[key] ?? 0))) / max).join(",")).join(" ");
  return <section className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-black/25 p-3" aria-label={title}>
    <div className="flex items-center justify-between gap-2">
      <div><h3 className="font-display text-xl">{title}</h3><p className="text-xs text-muted">Distribuição atual · escala 0–{max}</p></div>
      <span className="rounded-full border px-2 py-1 text-xs" style={{borderColor:paletteForTheme.line,color:paletteForTheme.line}}>RADAR</span>
    </div>
    <div className="mx-auto mt-2 w-full max-w-[390px]">
      <svg viewBox="0 0 360 292" role="img" aria-label={keys.map(k=>`${labels[k]}: ${values[k]??0} de ${max}`).join(", ")} className="h-auto w-full">
        {[0.25,0.5,0.75,1].map(level=><polygon key={level} points={polygon(level)} fill="none" stroke="currentColor" opacity={level===1?0.35:0.16} strokeWidth="1"/>)}
        {keys.map((key,i)=>{const [x,y]=point(i,0,1);return <line key={key} x1={cx} y1={cy} x2={x} y2={y} stroke="currentColor" opacity=".25" strokeWidth="1"/>})}
        <polygon points={dataPolygon} fill={paletteForTheme.fill} stroke={paletteForTheme.line} strokeWidth="2.8" strokeLinejoin="round" style={{filter:`drop-shadow(0 0 5px ${paletteForTheme.glow})`}}/>
        {keys.map((key,i)=>{const [x,y]=point(i,0,Math.max(0,Math.min(max,Number(values[key]??0)))/max);return <circle key={key} cx={x} cy={y} r="3.5" fill={paletteForTheme.line} stroke="#111" strokeWidth="1.5"/>})}
        {keys.map((key,i)=>{const angle=-Math.PI/2+(Math.PI*2*i)/keys.length;const x=cx+Math.cos(angle)*labelRadius;const y=cy+Math.sin(angle)*labelRadius;const anchor=Math.cos(angle)>.25?"start":Math.cos(angle)<-.25?"end":"middle";return <text key={key} x={x} y={y} textAnchor={anchor} dominantBaseline="middle" fill="currentColor" fontSize="10.5" fontWeight="600">{labels[key]}</text>})}
      </svg>
    </div>
    <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs sm:grid-cols-3">{keys.map(key=><div key={key} className="flex items-center justify-between gap-2"><span className="truncate text-muted">{labels[key]}</span><b className="tabular-nums">{values[key]??0}<span className="font-normal text-muted">/{max}</span></b></div>)}</div>
  </section>;
}
