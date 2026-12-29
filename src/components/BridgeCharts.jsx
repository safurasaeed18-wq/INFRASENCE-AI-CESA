import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const tooltipStyle = { border: '1px solid #e3eaf3', borderRadius: 8, boxShadow: '0 8px 20px rgba(32,56,85,.08)', fontSize: 12 }

export function BridgeTrendChart({ data, dataKey, name, color = '#2563eb', type = 'area' }) {
  const commonAxes = <><CartesianGrid vertical={false} stroke="#e8eef5" /><XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: '#718096', fontSize: 10 }} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#718096', fontSize: 10 }} width={28} /><Tooltip contentStyle={tooltipStyle} /></>

  if (type === 'bar') {
    return <ResponsiveContainer width="100%" height={150}><BarChart data={data} margin={{ top: 8, right: 2, left: -12, bottom: 0 }}>{commonAxes}<Bar dataKey={dataKey} name={name} fill={color} radius={[4, 4, 0, 0]} maxBarSize={24} /></BarChart></ResponsiveContainer>
  }

  const gradientId = `${dataKey}Fill`
  return <ResponsiveContainer width="100%" height={150}><AreaChart data={data} margin={{ top: 8, right: 2, left: -12, bottom: 0 }}><defs><linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity=".2" /><stop offset="100%" stopColor={color} stopOpacity="0" /></linearGradient></defs>{commonAxes}<Area type="monotone" dataKey={dataKey} name={name} stroke={color} strokeWidth={2.5} fill={`url(#${gradientId})`} /></AreaChart></ResponsiveContainer>
}
