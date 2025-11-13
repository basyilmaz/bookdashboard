import {
  Badge,
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  HStack,
  Icon,
  Input,
  Select,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Tag,
  TagLabel,
  Text,
  Textarea,
  VStack
} from '@chakra-ui/react';
import { format } from 'date-fns';
import { FiActivity, FiMail, FiMessageCircle, FiSend } from 'react-icons/fi';
import { useLeadStore } from '../store/useLeadStore';

const templates = [
  { label: 'Booking confirmation', body: 'Excited to connect tomorrow — here is the prep guide...' },
  { label: 'Reminder', body: 'Friendly reminder about our call in 24 hours.' },
  { label: 'Re-engagement', body: 'Wanted to share a new case study and reopen the convo.' }
];

export const CommunicationPanel = () => {
  const lead = useLeadStore((state) => state.leads[1]);

  if (!lead) return null;

  return (
    <Box p={6} borderRadius="2xl" bg="whiteAlpha.100" borderWidth="1px" borderColor="whiteAlpha.200" h="100%">
      <Flex justify="space-between" mb={4} align="center">
        <Text fontWeight="semibold">Communication center</Text>
        <Badge colorScheme="cyan">Synced with Gmail</Badge>
      </Flex>
      <Tabs variant="enclosed" colorScheme="purple">
        <TabList>
          <Tab gap={2}>
            <FiMail /> Email
          </Tab>
          <Tab gap={2}>
            <FiMessageCircle /> SMS
          </Tab>
          <Tab gap={2}>
            <FiActivity /> Automations
          </Tab>
        </TabList>
        <TabPanels>
          <TabPanel px={0}>
            <VStack align="stretch" spacing={4}>
              <FormControl>
                <FormLabel>To</FormLabel>
                <Input value={lead.email} readOnly bg="blackAlpha.400" />
              </FormControl>
              <FormControl>
                <FormLabel>Template</FormLabel>
                <Select>
                  {templates.map((template) => (
                    <option key={template.label} value={template.label}>
                      {template.label}
                    </option>
                  ))}
                </Select>
              </FormControl>
              <FormControl>
                <FormLabel>Subject</FormLabel>
                <Input defaultValue={`Next steps for ${lead.name}`} />
              </FormControl>
              <Textarea rows={6} defaultValue={templates[0].body} />
              <Button colorScheme="purple" leftIcon={<FiSend />}>Send email</Button>
            </VStack>
          </TabPanel>
          <TabPanel px={0}>
            <FormControl>
              <FormLabel>SMS template</FormLabel>
              <Textarea
                rows={5}
                defaultValue={`Hey ${lead.name.split(' ')[0]}! Here is your Calendly link for tomorrow. Reply if you need to reschedule.`}
              />
            </FormControl>
            <Flex justify="space-between" mt={2}>
              <Text fontSize="xs" color="whiteAlpha.600">
                138 / 160 characters
              </Text>
              <Button variant="ghost" size="sm">
                Schedule
              </Button>
            </Flex>
            <Button mt={4} leftIcon={<FiSend />} colorScheme="green">
              Send SMS
            </Button>
          </TabPanel>
          <TabPanel px={0}>
            <VStack align="stretch" spacing={3}>
              {[
                'Calendly booking -> Airtable -> CRM',
                'No show -> AI SMS + email follow-up',
                'Customer -> Trigger onboarding board'
              ].map((rule) => (
                <Flex key={rule} p={3} borderRadius="lg" bg="blackAlpha.400" align="center" justify="space-between">
                  <Text fontSize="sm">{rule}</Text>
                  <Tag colorScheme="purple" size="sm">
                    <TagLabel>Active</TagLabel>
                  </Tag>
                </Flex>
              ))}
            </VStack>
          </TabPanel>
        </TabPanels>
      </Tabs>
      <Box mt={6}>
        <Text fontSize="sm" color="whiteAlpha.700" mb={3}>
          Email history
        </Text>
        <VStack align="stretch" spacing={3} maxH="200px" overflowY="auto">
          {lead.communication.map((comm) => (
            <Flex key={comm.timestamp} p={3} borderRadius="lg" bg="blackAlpha.300" justify="space-between">
              <Box>
                <Text fontSize="sm" fontWeight="semibold">
                  {comm.subject}
                </Text>
                <Text fontSize="xs" color="whiteAlpha.600">
                  {format(new Date(comm.timestamp), 'MMM dd, hh:mm a')}
                </Text>
              </Box>
              <Tag colorScheme={comm.sentiment === 'positive' ? 'green' : comm.sentiment === 'neutral' ? 'yellow' : 'red'}>
                <TagLabel>{comm.sentiment}</TagLabel>
              </Tag>
            </Flex>
          ))}
        </VStack>
      </Box>
    </Box>
  );
};
