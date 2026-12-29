import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const tooltipStyle = { border: '1px solid #e3eaf3', borderRadius: 8, boxShadow: '0 8px 20px rgba(32,56,85,.08)', fontSize: 12 }
const axisTick = { fill: '#718096', fontSize: 10 }

export function HealthTrendChart({ data }) {
  return <ResponsiveContainer width="100%" height={230}><AreaChart data={data} margin={{ top: 8, right: 4, left: -18, bottom: 0 }}><defs><linearGradient id="dashboardHealthFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#2563eb" stopOpacity=".22" /><stop offset="100%" stopColor="#2563eb" stopOpacity="0" /></linearGradient></defs><CartesianGrid vertical={false} stroke="#e8eef5" /><XAxis dataKey="label" axisLine={false} tickLine={false} tick={axisTick} /><YAxis domain={[70, 100]} axisLine={false} tickLine={false} tick={axisTick} width={30} unit="%" /><Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${value}%`, 'Health score']} /><Area type="monotone" dataKey="score" name="Health score" stroke="#2563eb" strokeWidth={2.5} fill="url(#dashboardHealthFill)" /></AreaChart></ResponsiveContainer>
}

export function PollutionAnalysisChart({ data }) {
  return <ResponsiveContainer width="100%" height={230}><BarChart data={data} margin={{ top: 8, right: 2, left: -18, bottom: 0 }}><CartesianGrid vertical={false} stroke="#e8eef5" /><XAxis dataKey="label" axisLine={false} tickLine={false} tick={axisTick} /><YAxis axisLine={false} tickLine={false} tick={axisTick} width={28} /><Tooltip contentStyle={tooltipStyle} formatter={(value) => [value, 'AQI']} /><Bar dataKey="aqi" name="AQI" fill="#18a870" radius={[5, 5, 0, 0]} maxBarSize={30} /></BarChart></ResponsiveContainer>
}

export function SensorConnectivityChart({ data }) {
  return <ResponsiveContainer width="100%" height={230}><BarChart data={data} layout="vertical" margin={{ top: 8, right: 14, left: 8, bottom: 0 }}><CartesianGrid horizontal={false} stroke="#e8eef5" /><XAxis type="number" domain={[0, 100]} axisLine={false} tickLine={false} tick={axisTick} unit="%" /><YAxis type="category" dataKey="label" axisLine={false} tickLine={false} tick={axisTick} width={78} /><Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${value}%`, 'Share']} /><Bar dataKey="percentage" name="Share" fill="#2563eb" radius={[0, 5, 5, 0]} maxBarSize={20} /></BarChart></ResponsiveContainer>
}

export function CategoryDistributionChart({ data }) {
  return <ResponsiveContainer width="100%" height={230}><PieChart><Tooltip contentStyle={tooltipStyle} formatter={(value, name) => [`${value} demo records`, name]} /><Legend verticalAlign="bottom" iconType="circle" iconSize={7} wrapperStyle={{ fontSize: 10, color: '#607088' }} /><Pie data={data} dataKey="count" nameKey="name" cx="50%" cy="44%" innerRadius={48} outerRadius={77} paddingAngle={3}>{data.map((entry) => <Cell key={entry.name} fill={entry.color} />)}</Pie></PieChart></ResponsiveContainer>
}
