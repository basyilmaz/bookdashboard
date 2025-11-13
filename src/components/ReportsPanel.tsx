import { Box, Button, Checkbox, Flex, Heading, Select, SimpleGrid, Text } from '@chakra-ui/react';

const reportBlocks = [
  {
    title: 'Lead source performance',
    description: 'Compare booked calls, customers and revenue by origin.'
  },
  {
    title: 'No-show pattern analysis',
    description: 'Highlight cohorts with elevated drop-off risk.'
  },
  {
    title: 'Revenue attribution',
    description: 'Map pipeline value to campaigns and setters.'
  },
  {
    title: 'Communication effectiveness',
    description: 'Correlate response time with conversion outcomes.'
  }
];

export const ReportsPanel = () => (
  <Box p={6} borderRadius="2xl" borderWidth="1px" borderColor="whiteAlpha.200" bg="whiteAlpha.100">
    <Flex justify="space-between" align="center" mb={6} wrap="wrap" gap={4}>
      <Heading size="sm">Reporting & analytics</Heading>
      <Flex gap={3}>
        <Select placeholder="Date range" bg="blackAlpha.500" maxW="200px">
          <option value="30">Last 30 days</option>
          <option value="90">Last 90 days</option>
          <option value="custom">Custom</option>
        </Select>
        <Button colorScheme="purple">Schedule report</Button>
      </Flex>
    </Flex>
    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
      {reportBlocks.map((block) => (
        <Box key={block.title} p={4} borderRadius="lg" bg="blackAlpha.300" borderWidth="1px" borderColor="whiteAlpha.200">
          <Heading size="sm" mb={2}>
            {block.title}
          </Heading>
          <Text fontSize="sm" color="whiteAlpha.700">
            {block.description}
          </Text>
          <Checkbox mt={3} colorScheme="purple">
            Include in export
          </Checkbox>
        </Box>
      ))}
    </SimpleGrid>
    <Button mt={6} variant="outline" colorScheme="purple">
      Export custom dashboard
    </Button>
  </Box>
);
