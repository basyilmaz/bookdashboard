import { Badge, Box, Flex, Grid, GridItem, Heading, Icon, Text } from '@chakra-ui/react';
import { FiAlertTriangle, FiCpu, FiZap } from 'react-icons/fi';
import { WorkflowNode } from '../types';

const nodes: WorkflowNode[] = [
  {
    id: 'trigger-1',
    label: 'Calendly booking',
    type: 'trigger',
    status: 'active',
    description: 'Webhook trigger · calendly.com/inbound'
  },
  {
    id: 'action-1',
    label: 'Create Airtable record',
    type: 'action',
    status: 'active',
    description: 'Sync Q&A + timestamps'
  },
  {
    id: 'ai-1',
    label: 'Generate AI summary',
    type: 'ai',
    status: 'active',
    description: 'OpenAI GPT-4o mini'
  },
  {
    id: 'integration-1',
    label: 'GoHighLevel update',
    type: 'integration',
    status: 'paused',
    description: 'Webhook for CRM pipeline'
  }
];

const typeIcon: Record<WorkflowNode['type'], typeof FiZap> = {
  trigger: FiZap,
  action: FiCpu,
  ai: FiCpu,
  integration: FiAlertTriangle
};

export const WorkflowPanel = () => (
  <Box p={6} borderRadius="2xl" bg="whiteAlpha.100" borderWidth="1px" borderColor="whiteAlpha.200">
    <Flex justify="space-between" align="center" mb={4}>
      <Heading size="sm">Automation workflows</Heading>
      <Badge colorScheme="purple">4 live</Badge>
    </Flex>
    <Grid templateColumns={{ base: 'repeat(1, 1fr)', lg: 'repeat(2, 1fr)' }} gap={4}>
      {nodes.map((node) => (
        <GridItem key={node.id}>
          <Flex p={4} borderRadius="lg" bg="blackAlpha.300" align="center" gap={4}>
            <Flex w={12} h={12} borderRadius="full" bg="whiteAlpha.200" align="center" justify="center">
              <Icon as={typeIcon[node.type]} />
            </Flex>
            <Box flex={1}>
              <Text fontWeight="semibold">{node.label}</Text>
              <Text fontSize="sm" color="whiteAlpha.600">
                {node.description}
              </Text>
            </Box>
            <Badge colorScheme={node.status === 'active' ? 'green' : node.status === 'paused' ? 'yellow' : 'red'}>
              {node.status}
            </Badge>
          </Flex>
        </GridItem>
      ))}
    </Grid>
  </Box>
);
