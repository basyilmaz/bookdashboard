import { Box, Grid, Heading, Text } from '@chakra-ui/react';
import { useMemo } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Funnel,
  FunnelChart,
  LabelList,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip as ReTooltip,
  XAxis,
  YAxis
} from 'recharts';
import { useLeadStore } from '../store/useLeadStore';

const statusEmoji: Record<string, string> = {
  Booked: '📅',
  'No show': '⚠️',
  Customer: '💎',
  "Can't buy right now": '🧊'
};

const sourceEmoji: Record<string, string> = {
  Instagram: '🔥',
  YouTube: '📹',
  Skool: '📚',
  Referral: '🤝',
  Other: '🦅'
};

export const AnalyticsPanel = () => {
  const { leads, computed } = useLeadStore((state) => ({ leads: state.leads, computed: state.computed }));

  const data = useMemo(() => {
    const statusData = Object.entries(statusEmoji).map(([status, emoji]) => ({
      status,
      label: `${emoji} ${status}`,
      value: leads.filter((lead) => lead.status === status).length
    }));

    const sourceData = Object.entries(computed.sourceBreakdown).map(([source, value]) => ({
      source,
      label: `${sourceEmoji[source] ?? '🦅'} ${source}`,
      value
    }));

    const monthly = ['Apr', 'May', 'Jun', 'Jul', 'Aug'].map((month, index) => ({
      name: month,
      bookings: 14 + index * 3,
      revenue: 16 + index * 4
    }));

    const funnelData = [
      { stage: 'New leads', value: leads.length },
      { stage: 'Qualified', value: Math.round(leads.length * 0.76) },
      { stage: 'Booked', value: Math.round(leads.length * 0.5) },
      { stage: 'Customers', value: Math.round(leads.length * computed.conversionRate) }
    ];

    return { statusData, sourceData, monthly, funnelData };
  }, [leads, computed]);

  return (
    <Grid templateColumns={{ base: '1fr', xl: 'repeat(2, 1fr)' }} gap={6}>
      <Box p={6} borderRadius="2xl" bg="whiteAlpha.100" borderWidth="1px" borderColor="whiteAlpha.200" minH="320px">
        <Heading size="sm" mb={4} color="whiteAlpha.800">
          Lead source distribution
        </Heading>
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <ReTooltip contentStyle={{ background: '#0f172a', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)' }} />
            <Pie data={data.sourceData} dataKey="value" nameKey="label" innerRadius={60} outerRadius={90}>
              <LabelList dataKey="label" position="outside" fill="#e2e8f0" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </Box>
      <Box p={6} borderRadius="2xl" bg="whiteAlpha.100" borderWidth="1px" borderColor="whiteAlpha.200" minH="320px">
        <Heading size="sm" mb={4} color="whiteAlpha.800">
          Status progression funnel
        </Heading>
        <ResponsiveContainer width="100%" height={260}>
          <FunnelChart>
            <Tooltip content={<></>} />
            <Funnel dataKey="value" data={data.funnelData} isAnimationActive fill="#a855f7">
              <LabelList dataKey="stage" position="right" fill="#cbd5f5" />
            </Funnel>
          </FunnelChart>
        </ResponsiveContainer>
      </Box>
      <Box p={6} borderRadius="2xl" bg="whiteAlpha.100" borderWidth="1px" borderColor="whiteAlpha.200" minH="320px">
        <Heading size="sm" mb={4} color="whiteAlpha.800">
          Monthly booking trend
        </Heading>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={data.monthly}>
            <defs>
              <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.9} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <ReTooltip contentStyle={{ background: '#0f172a', borderRadius: 12 }} />
            <Area type="monotone" dataKey="bookings" stroke="#6366f1" fill="url(#colorBookings)" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </Box>
      <Box p={6} borderRadius="2xl" bg="whiteAlpha.100" borderWidth="1px" borderColor="whiteAlpha.200" minH="320px">
        <Heading size="sm" mb={4} color="whiteAlpha.800">
          Revenue forecasting
        </Heading>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data.monthly}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <ReTooltip contentStyle={{ background: '#0f172a', borderRadius: 12 }} />
            <Bar dataKey="revenue" fill="#10b981" radius={[12, 12, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <Text fontSize="sm" color="whiteAlpha.700" mt={3}>
          Projected pipeline ${computed.revenuePipeline.toLocaleString()} next 45 days
        </Text>
      </Box>
    </Grid>
  );
};

const Tooltip = ({ content }: { content?: React.ReactNode }) => (
  <Box display="none">{content}</Box>
);
