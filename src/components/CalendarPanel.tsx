import { Badge, Box, Button, Flex, Grid, GridItem, Heading, Text } from '@chakra-ui/react';
import { format } from 'date-fns';

const slots = [
  { time: '09:00', status: 'Available' },
  { time: '10:30', status: 'Booked' },
  { time: '12:00', status: 'Available' },
  { time: '14:00', status: 'Booked' },
  { time: '16:30', status: 'Available' }
];

export const CalendarPanel = () => {
  const now = new Date();
  return (
    <Box p={6} borderRadius="2xl" borderWidth="1px" borderColor="whiteAlpha.200" bg="whiteAlpha.100">
      <Flex justify="space-between" align="center" mb={4}>
        <Heading size="sm">Calendar</Heading>
        <Badge colorScheme="cyan">Calendly synced</Badge>
      </Flex>
      <Text fontSize="sm" color="whiteAlpha.600" mb={4}>
        {format(now, 'EEEE, MMMM dd, yyyy')}
      </Text>
      <Grid templateColumns={{ base: 'repeat(1, 1fr)', md: 'repeat(2, 1fr)' }} gap={3}>
        {slots.map((slot) => (
          <GridItem key={slot.time}>
            <Flex
              p={4}
              borderRadius="lg"
              bg={slot.status === 'Booked' ? 'red.500' : 'blackAlpha.400'}
              justify="space-between"
              align="center"
            >
              <Text fontWeight="semibold">{slot.time}</Text>
              <Badge colorScheme={slot.status === 'Booked' ? 'red' : 'green'}>{slot.status}</Badge>
            </Flex>
          </GridItem>
        ))}
      </Grid>
      <Button mt={4} width="full" colorScheme="purple">
        Open availability
      </Button>
    </Box>
  );
};
