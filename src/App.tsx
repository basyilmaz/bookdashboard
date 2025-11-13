import {
  Box,
  Container,
  Grid,
  GridItem,
  SimpleGrid,
  Stack,
  Text,
  useBreakpointValue
} from '@chakra-ui/react';
import { NavBar } from './components/NavBar';
import { KpiGrid } from './components/KpiGrid';
import { AnalyticsPanel } from './components/AnalyticsPanel';
import { LeadTable } from './components/LeadTable';
import { ActivityFeed } from './components/ActivityFeed';
import { AISidePanel } from './components/AISidePanel';
import { CommunicationPanel } from './components/CommunicationPanel';
import { WorkflowPanel } from './components/WorkflowPanel';
import { CalendarPanel } from './components/CalendarPanel';
import { ReportsPanel } from './components/ReportsPanel';

function App() {
  const layout = useBreakpointValue({ base: 'column', xl: 'row' });
  return (
    <Box minH="100vh" bgGradient="linear(to-b, gray.900, gray.950)">
      <NavBar />
      <Container maxW="8xl" py={10}>
        <Stack spacing={10}>
          <Box>
            <Text fontSize="xs" textTransform="uppercase" color="whiteAlpha.600" letterSpacing="0.1em">
              Overview
            </Text>
            <Text fontSize="3xl" fontWeight="bold">
              Booking intelligence & automation hub
            </Text>
          </Box>
          <KpiGrid />
          <AnalyticsPanel />
          <Grid templateColumns={{ base: '1fr', lg: '2fr 1fr' }} gap={6} alignItems="stretch">
            <LeadTable />
            <Stack spacing={6}>
              <ActivityFeed />
              <CalendarPanel />
            </Stack>
          </Grid>
          <SimpleGrid columns={{ base: 1, xl: 2 }} spacing={6}>
            <CommunicationPanel />
            <AISidePanel />
          </SimpleGrid>
          <SimpleGrid columns={{ base: 1, xl: 2 }} spacing={6}>
            <WorkflowPanel />
            <ReportsPanel />
          </SimpleGrid>
        </Stack>
      </Container>
    </Box>
  );
}

export default App;
