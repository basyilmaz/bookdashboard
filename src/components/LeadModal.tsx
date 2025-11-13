import {
  Badge,
  Box,
  Button,
  FormControl,
  FormLabel,
  HStack,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Switch,
  Textarea,
  VStack,
  useToast
} from '@chakra-ui/react';
import { useState } from 'react';
import { Lead } from '../types';
import { useLeadStore } from '../store/useLeadStore';

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  lead: Lead | null;
}

export const LeadModal = ({ isOpen, onClose, lead }: LeadModalProps) => {
  const [localLead, setLocalLead] = useState<Lead | null>(lead);
  const updateLead = useLeadStore((state) => state.updateLead);
  const toast = useToast();

  if (lead && localLead?.id !== lead.id) {
    setLocalLead(lead);
  }

  const handleSave = () => {
    if (!localLead) return;
    updateLead(localLead.id, localLead);
    toast({ title: 'Lead updated', status: 'success' });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="4xl">
      <ModalOverlay />
      <ModalContent bg="gray.900" border="1px solid" borderColor="whiteAlpha.200">
        <ModalHeader>
          <HStack justify="space-between">
            <Box>
              <Badge colorScheme="purple" borderRadius="full" mb={2}>
                {lead?.id}
              </Badge>
              <Box fontWeight="bold" fontSize="2xl">
                {lead?.name}
              </Box>
            </Box>
          </HStack>
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          {localLead && (
            <VStack spacing={6} align="stretch">
              <FormControl>
                <FormLabel>Email</FormLabel>
                <Input value={localLead.email} onChange={(e) => setLocalLead({ ...localLead, email: e.target.value })} />
              </FormControl>
              <FormControl>
                <FormLabel>Phone</FormLabel>
                <Input value={localLead.phone} onChange={(e) => setLocalLead({ ...localLead, phone: e.target.value })} />
              </FormControl>
              <FormControl>
                <FormLabel>AI summary</FormLabel>
                <Textarea
                  rows={4}
                  value={localLead.aiSummary}
                  onChange={(e) => setLocalLead({ ...localLead, aiSummary: e.target.value })}
                />
              </FormControl>
              <FormControl display="flex" justifyContent="space-between" alignItems="center">
                <FormLabel mb="0">Has budget</FormLabel>
                <Switch
                  isChecked={localLead.qualification.hasBudget}
                  onChange={(e) =>
                    setLocalLead({
                      ...localLead,
                      qualification: { ...localLead.qualification, hasBudget: e.target.checked }
                    })
                  }
                  colorScheme="purple"
                />
              </FormControl>
            </VStack>
          )}
        </ModalBody>
        <ModalFooter>
          <Button variant="ghost" mr={3} onClick={onClose}>
            Cancel
          </Button>
          <Button colorScheme="purple" onClick={handleSave}>
            Save changes
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};
