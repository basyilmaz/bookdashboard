import { Avatar, Box, HStack, Text, VStack } from '@chakra-ui/react';
import { formatDistanceToNow } from 'date-fns';
import { useLeadStore } from '../store/useLeadStore';

const activityIcons: Record<string, string> = {
  Booked: 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f4c5.svg',
  'No show': 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/26a0.svg',
  Email: 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/2709.svg'
};

export const ActivityFeed = () => {
  const leads = useLeadStore((state) => state.leads);

  const activity = leads.flatMap((lead) => [
    {
      id: `${lead.id}-status`,
      title: `${lead.name} marked as ${lead.status}`,
      timestamp: lead.dateBooked,
      type: lead.status
    },
    ...lead.communication.map((comm) => ({
      id: `${lead.id}-${comm.timestamp}`,
      title: `${comm.channel} · ${comm.subject}`,
      timestamp: comm.timestamp,
      type: comm.channel
    }))
  ]);

  return (
    <Box p={6} borderRadius="2xl" bg="whiteAlpha.100" borderWidth="1px" borderColor="whiteAlpha.200">
      <Text fontWeight="semibold" mb={4}>
        Recent activity
      </Text>
      <VStack align="stretch" spacing={4} maxH="360px" overflowY="auto">
        {activity.slice(0, 8).map((item) => (
          <HStack key={item.id} spacing={4} align="flex-start">
            <Avatar size="sm" src={activityIcons[item.type] ?? activityIcons.Email} bg="whiteAlpha.100" />
            <Box>
              <Text fontSize="sm">{item.title}</Text>
              <Text fontSize="xs" color="whiteAlpha.600">
                {formatDistanceToNow(new Date(item.timestamp), { addSuffix: true })}
              </Text>
            </Box>
          </HStack>
        ))}
      </VStack>
    </Box>
  );
};
