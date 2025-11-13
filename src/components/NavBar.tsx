import {
  Avatar,
  Badge,
  Box,
  Button,
  Flex,
  HStack,
  IconButton,
  Input,
  InputGroup,
  InputLeftElement,
  Text,
  useColorMode,
  useColorModeValue
} from '@chakra-ui/react';
import { FiBell, FiMoon, FiSearch, FiSun } from 'react-icons/fi';

export const NavBar = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  const bg = useColorModeValue('whiteAlpha.200', 'blackAlpha.300');

  return (
    <Flex align="center" justify="space-between" py={4} px={6} borderBottomWidth="1px" borderColor="whiteAlpha.200">
      <HStack spacing={6}>
        <Text fontWeight="bold" fontSize="lg">
          Lovable Command Center
        </Text>
        <Badge colorScheme="purple" borderRadius="md" px={2} py={1} fontSize="0.75rem">
          Automation live
        </Badge>
      </HStack>
      <Flex align="center" gap={4} flex={1} justify="flex-end">
        <InputGroup maxW="360px">
          <InputLeftElement pointerEvents="none" color="whiteAlpha.600">
            <FiSearch />
          </InputLeftElement>
          <Input placeholder="Search anything" bg={bg} border="none" _placeholder={{ color: 'whiteAlpha.700' }} />
        </InputGroup>
        <IconButton
          aria-label="Notifications"
          icon={<FiBell />}
          variant="ghost"
          colorScheme="purple"
          position="relative"
        >
          <Box position="absolute" top="6px" right="6px" w="2" h="2" bg="red.400" borderRadius="full" />
        </IconButton>
        <Button onClick={toggleColorMode} variant="ghost">
          {colorMode === 'light' ? <FiMoon /> : <FiSun />}
        </Button>
        <Avatar name="Nova Ops" size="sm" src="https://i.pravatar.cc/64?img=8" />
      </Flex>
    </Flex>
  );
};
