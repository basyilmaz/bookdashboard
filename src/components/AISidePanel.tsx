import {
  Badge,
  Box,
  Button,
  Divider,
  Flex,
  Heading,
  Icon,
  Stack,
  Text,
  Textarea,
  VStack
} from '@chakra-ui/react';
import { format } from 'date-fns';
import { FiCpu, FiMessageSquare, FiSend } from 'react-icons/fi';
import { useLeadStore } from '../store/useLeadStore';

export const AISidePanel = () => {
  const lead = useLeadStore((state) => state.leads[0]);

  if (!lead) return null;

  return (
    <Box p={6} borderRadius="2xl" bg="whiteAlpha.100" borderWidth="1px" borderColor="whiteAlpha.200" h="100%">
      <Flex align="center" justify="space-between" mb={4}>
        <Heading size="sm">AI Intelligence</Heading>
        <Badge colorScheme="green">Realtime</Badge>
      </Flex>
      <Stack spacing={6}>
        <Box>
          <Text fontSize="sm" color="whiteAlpha.700" mb={2}>
            Smart lead scoring
          </Text>
          <Flex gap={3}>
            <ScoreCard label="Fit" value={lead.aiScore} />
            <ScoreCard label="Conversion" value={Math.round(lead.conversionProbability * 100)} suffix="%" />
            <ScoreCard label="No-show risk" value={Math.round(lead.noShowRisk * 100)} suffix="%" />
          </Flex>
        </Box>
        <Box>
          <Text fontSize="sm" color="whiteAlpha.700" mb={2}>
            AI email intelligence
          </Text>
          <VStack align="stretch" spacing={4}>
            {lead.aiSummaryHistory.map((entry) => (
              <Box key={entry.timestamp} p={3} borderRadius="lg" bg="blackAlpha.400">
                <Text fontSize="xs" color="whiteAlpha.600">
                  {format(new Date(entry.timestamp), 'MMM dd, hh:mm a')}
                </Text>
                <Text fontSize="sm">{entry.body}</Text>
              </Box>
            ))}
          </VStack>
        </Box>
        <Divider borderColor="whiteAlpha.200" />
        <Box>
          <Flex align="center" justify="space-between" mb={3}>
            <Heading size="xs">AI generated email</Heading>
            <Button variant="ghost" size="xs" leftIcon={<FiCpu />}>
              Regenerate
            </Button>
          </Flex>
          <Textarea rows={5} defaultValue={lead.aiSummary} />
          <Button mt={3} colorScheme="purple" leftIcon={<FiSend />}
            >
            Send via Gmail
          </Button>
        </Box>
        <Divider borderColor="whiteAlpha.200" />
        <Box>
          <Heading size="xs" mb={3}>
            Messaging suggestions
          </Heading>
          <VStack align="stretch" spacing={3}>
            {['Reminder: tomorrow’s strategy workshop', 'AI SMS: share Calendly + value prop', 'Follow-up: invite to Slack community'].map(
              (item) => (
                <Flex key={item} p={3} borderRadius="lg" bg="blackAlpha.300" align="center" justify="space-between">
                  <Text fontSize="sm">{item}</Text>
                  <Icon as={FiMessageSquare} />
                </Flex>
              )
            )}
          </VStack>
        </Box>
      </Stack>
    </Box>
  );
};

const ScoreCard = ({ label, value, suffix }: { label: string; value: number; suffix?: string }) => (
  <Box flex={1} p={3} borderRadius="lg" bg="blackAlpha.400">
    <Text fontSize="xs" color="whiteAlpha.600">
      {label}
    </Text>
    <Text fontWeight="bold" fontSize="lg">
      {value}
      {suffix}
    </Text>
  </Box>
);
