import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const COLORS = ['#58a6ff', '#3fb950', '#f78166', '#d2a8ff', '#ffa657', '#79c0ff', '#56d364', '#ff7b72']

export default function LangChart({ languages }) {
  const top = languages.slice(0, 8)
  const data = top.map(l => ({ ...l, pct: l.pct ?? Math.round((l.count / top.reduce((s, x) => s + x.count, 0)) * 100) }))

  return (
    <div>
      <h2 className="text-white font-semibold text-lg mb-4">기술 스택</h2>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            dataKey="count"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={2}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(v, n, p) => [`${p.payload.pct}%`, n]}
            contentStyle={{ background: '#161b22', border: '1px solid #30363d', borderRadius: 8, color: '#e6edf3' }}
          />
          <Legend
            formatter={(value) => <span style={{ color: '#e6edf3', fontSize: 12 }}>{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
