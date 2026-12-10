import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [1, 2, 3, 4, 5, 6, 7, 8].map((e) => ({ ep: `E${e}`, year: e === 1 ? 2026 : 2016 }));

export default function AnomalyChart() {
  return (
    <div className="h-80 w-full" role="img" aria-label="Release year by episode: Episode 1 is listed as 2026, Episodes 2 to 8 as 2016.">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 28, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="var(--foreground)" strokeOpacity={0.12} vertical={false} />
          <XAxis dataKey="ep" tickLine={false} axisLine={{ stroke: "var(--foreground)" }} tick={{ fill: "var(--foreground)", fontSize: 12 }} />
          <YAxis domain={[2010, 2028]} ticks={[2010, 2016, 2022, 2026]} tickLine={false} axisLine={false} width={44} tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
          <Tooltip cursor={{ fill: "var(--muted)" }} contentStyle={{ background: "var(--background)", border: "1px solid var(--foreground)", borderRadius: 0 }} formatter={(v) => [v, "Release year"]} />
          <Bar dataKey="year" isAnimationActive={false} stroke="var(--foreground)" strokeWidth={1}>
            {data.map((d) => (
              <Cell key={d.ep} fill={d.year === 2026 ? "var(--signal)" : "var(--background)"} />
            ))}
            <LabelList dataKey="year" position="top" fill="var(--foreground)" fontSize={11} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
