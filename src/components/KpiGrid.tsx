import {
  Box,
  Flex,
  Grid,
  GridItem,
  Icon,
  Progress,
  Stat,
  StatHelpText,
  StatLabel,
  StatNumber,
  Text,
  Tooltip
} from '@chakra-ui/react';
import { FiClock, FiDollarSign, FiTarget, FiTrendingUp } from 'react-icons/fi';
import { useLeadStore } from '../store/useLeadStore';

const cards = [
  {
    key: 'booked',
    label: 'Leads this month',
    icon: FiTrendingUp,
    color: 'cyan.400',
    format: (value: number) => value.toString()
  },
  {
    key: 'conversion',
    label: 'Conversion rate',
    icon: FiTarget,
    color: 'purple.400',
    format: (value: number) => `${(value * 100).toFixed(1)}%`
  },
  {
    key: 'response',
    label: 'Avg. response time',
    icon: FiClock,
    color: 'orange.300',
    format: (value: number) => `${Math.round(value)} mins`
  },
  {
    key: 'pipeline',
    label: 'Pipeline value',
    icon: FiDollarSign,
    color: 'green.300',
    format: (value: number) => `$${value.toLocaleString()}`
  }
] as const;

export const KpiGrid = () => {
  const computed = useLeadStore((state) => state.computed);

  const values: Record<(typeof cards)[number]['key'], number> = {
    booked: computed.bookedThisMonth,
    conversion: computed.conversionRate,
    response: computed.avgResponseMinutes,
    pipeline: computed.revenuePipeline
  } as const;

  return (
    <Grid templateColumns={{ base: 'repeat(1, 1fr)', md: 'repeat(2, 1fr)', xl: 'repeat(4, 1fr)' }} gap={4}>
      {cards.map((card) => (
        <GridItem key={card.key}>
          <Box p={5} bg="whiteAlpha.100" borderRadius="xl" borderWidth="1px" borderColor="whiteAlpha.200">
            <Flex align="center" justify="space-between" mb={4}>
              <Flex direction="column">
                <Stat>
                  <StatLabel color="whiteAlpha.700">{card.label}</StatLabel>
                  <StatNumber fontSize="2xl">{card.format(values[card.key])}</StatNumber>
                  <StatHelpText color="whiteAlpha.600">Updated just now</StatHelpText>
                </Stat>
              </Flex>
              <Flex
                w={12}
                h={12}
                align="center"
                justify="center"
                borderRadius="full"
                bg="blackAlpha.400"
                color={card.color}
              >
                <Icon as={card.icon} boxSize={6} />
              </Flex>
            </Flex>
            {card.key === 'conversion' && (
              <Tooltip label="Booked to customer" placement="bottom-start">
                <Progress value={values[card.key] * 100} colorScheme="purple" borderRadius="full" />
              </Tooltip>
            )}
            {card.key === 'booked' && <Text fontSize="sm">+18% vs last 30 days</Text>}
          </Box>
        </GridItem>
      ))}
    </Grid>
  );
};
