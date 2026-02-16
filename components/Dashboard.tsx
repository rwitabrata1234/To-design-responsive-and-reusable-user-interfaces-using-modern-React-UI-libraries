
import React from 'react';
import { Grid, Card, CardContent, Typography, Box, Paper } from '@mui/material';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const data = [
  { name: 'Jan', uv: 4000, pv: 2400 },
  { name: 'Feb', uv: 3000, pv: 1398 },
  { name: 'Mar', uv: 2000, pv: 9800 },
  { name: 'Apr', uv: 2780, pv: 3908 },
  { name: 'May', uv: 1890, pv: 4800 },
  { name: 'Jun', uv: 2390, pv: 3800 },
  { name: 'Jul', uv: 3490, pv: 4300 },
];

const StatCard = ({ title, value, change, trend }: { title: string, value: string, change: string, trend: 'up' | 'down' }) => (
  <Card sx={{ height: '100%', boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)' }}>
    <CardContent>
      <Typography color="textSecondary" gutterBottom variant="overline" fontWeight="bold">
        {title}
      </Typography>
      <Typography variant="h4" component="div" fontWeight="bold">
        {value}
      </Typography>
      <Box display="flex" alignItems="center" mt={1}>
        <Typography
          variant="body2"
          sx={{ color: trend === 'up' ? 'success.main' : 'error.main', fontWeight: 'medium' }}
        >
          {trend === 'up' ? '↑' : '↓'} {change}
        </Typography>
        <Typography variant="body2" color="textSecondary" ml={1}>
          vs last month
        </Typography>
      </Box>
    </CardContent>
  </Card>
);

const Dashboard: React.FC = () => {
  return (
    <Box p={3}>
      <Box mb={4}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Enterprise Dashboard
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Overview of your application performance and user engagement.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Stats Section */}
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Total Users" value="24,512" change="12%" trend="up" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Revenue" value="$84,200" change="8.2%" trend="up" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Conversion Rate" value="3.42%" change="1.5%" trend="down" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Active Sessions" value="1,204" change="24%" trend="up" />
        </Grid>

        {/* Charts Section */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, height: 400, boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)' }}>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Traffic Trends
            </Typography>
            <Box height={320}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="uv" stroke="#6366f1" fillOpacity={1} fill="url(#colorUv)" />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, height: 400, boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)' }}>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              User Activity
            </Typography>
            <Box height={320}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                     contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="pv" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>

        {/* Recent Activity Table (Placeholder for Demo) */}
        <Grid item xs={12}>
           <Paper sx={{ p: 3, boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)' }}>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              System Insights
            </Typography>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4 p-4 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                    {i}
                  </div>
                  <div className="flex-grow">
                    <p className="font-medium text-slate-800">Monthly report generated for North America region</p>
                    <p className="text-sm text-slate-500">2 hours ago • Marketing Team</p>
                  </div>
                  <span className="px-2 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded">Completed</span>
                </div>
              ))}
            </div>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
