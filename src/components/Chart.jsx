import { ResponsiveContainer, Tooltip, AreaChart, Area, CartesianGrid, XAxis, YAxis, BarChart, Bar } from 'recharts'

const trendData = [
  { month: 'Jul', score: 76 }, { month: 'Aug', score: 78 }, { month: 'Sep', score: 77 },
  { month: 'Oct', score: 81 }, { month: 'Nov', score: 83 }, { month: 'Dec', score: 84 },
]
const pollutionData = [
  { label: 'Mon', aqi: 42 }, { label: 'Tue', aqi: 48 }, { label: 'Wed', aqi: 36 }, { label: 'Thu', aqi: 51 }, { label: 'Fri', aqi: 45 }, { label: 'Sat', aqi: 31 }, { label: 'Sun', aqi: 38 },
]

const tooltipStyle = { border: '1px solid #e3eaf3', borderRadius: 8, boxShadow: '0 8px 20px rgba(32,56,85,.08)' }

export function TrendChart() {
  return <ResponsiveContainer width="100%" height={250}><AreaChart data={trendData} margin={{ top: 10, right: 8, left: -22, bottom: 0 }}><defs><linearGradient id="healthFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#2563eb" stopOpacity=".22"/><stop offset="100%" stopColor="#2563eb" stopOpacity="0"/></linearGradient></defs><CartesianGrid vertical={false} stroke="#e8eef5"/><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#718096', fontSize: 12 }}/><YAxis domain={[70, 90]} axisLine={false} tickLine={false} tick={{ fill: '#718096', fontSize: 12 }}/><Tooltip contentStyle={tooltipStyle}/><Area type="monotone" dataKey="score" name="Health score" stroke="#2563eb" strokeWidth={3} fill="url(#healthFill)"/></AreaChart></ResponsiveContainer>
}

export function PollutionChart() {
  return <ResponsiveContainer width="100%" height={210}><BarChart data={pollutionData} margin={{ top: 8, right: 0, left: -25, bottom: 0 }}><CartesianGrid vertical={false} stroke="#e8eef5"/><XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: '#718096', fontSize: 12 }}/><YAxis axisLine={false} tickLine={false} tick={{ fill: '#718096', fontSize: 12 }}/><Tooltip contentStyle={tooltipStyle}/><Bar dataKey="aqi" name="AQI (demo)" fill="#18a870" radius={[5, 5, 0, 0]} maxBarSize={30}/></BarChart></ResponsiveContainer>
}
