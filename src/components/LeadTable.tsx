import {
  Badge,
  Box,
  Button,
  Checkbox,
  Flex,
  HStack,
  IconButton,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Select,
  Stack,
  Tag,
  TagLabel,
  Text,
  useDisclosure,
  useToast
} from '@chakra-ui/react';
import { useMemo, useState } from 'react';
import {
  ColumnDef,
  SortingState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table';
import { format } from 'date-fns';
import { FiChevronDown, FiEdit2, FiFilter, FiMail, FiMoreHorizontal, FiTrash } from 'react-icons/fi';
import { Lead } from '../types';
import { useLeadStore } from '../store/useLeadStore';
import { useFilteredLeads } from '../hooks/useFilteredLeads';
import { LeadModal } from './LeadModal';

const statusColors: Record<Lead['status'], string> = {
  Booked: 'cyan',
  'No show': 'orange',
  Customer: 'green',
  "Can't buy right now": 'purple'
};

export const LeadTable = () => {
  const toast = useToast();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const leads = useFilteredLeads();
  const { updateFilters, filters, removeLead } = useLeadStore((state) => ({
    updateFilters: state.updateFilters,
    filters: state.filters,
    removeLead: state.removeLead
  }));
  const modal = useDisclosure();
  const [activeLead, setActiveLead] = useState<Lead | null>(null);

  const columns = useMemo<ColumnDef<Lead>[]>(
    () => [
      {
        id: 'select',
        header: () => (
          <Checkbox
            isChecked={leads.length > 0 && Object.values(selected).every(Boolean)}
            onChange={(event) => {
              const next = leads.reduce<Record<string, boolean>>((acc, lead) => {
                acc[lead.id] = event.target.checked;
                return acc;
              }, {});
              setSelected(next);
            }}
            colorScheme="purple"
          />
        ),
        cell: (info) => (
          <Checkbox
            isChecked={selected[info.row.original.id] ?? false}
            onChange={(event) =>
              setSelected((prev) => ({ ...prev, [info.row.original.id]: event.target.checked }))
            }
            colorScheme="purple"
          />
        )
      },
      {
        accessorKey: 'name',
        header: 'Lead',
        cell: (info) => (
          <Box>
            <Text fontWeight="medium">{info.getValue<string>()}</Text>
            <Text fontSize="sm" color="whiteAlpha.600">
              {info.row.original.email}
            </Text>
          </Box>
        )
      },
      {
        accessorKey: 'source',
        header: 'Source',
        cell: (info) => (
          <Tag colorScheme="purple" variant="subtle" borderRadius="full">
            <TagLabel>{info.getValue<string>()}</TagLabel>
          </Tag>
        )
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: (info) => (
          <Badge colorScheme={statusColors[info.getValue<Lead['status']>()]} borderRadius="full">
            {info.getValue<string>()}
          </Badge>
        )
      },
      {
        accessorKey: 'dateBooked',
        header: 'Booked',
        cell: (info) => format(new Date(info.getValue<string>()), 'MMM dd, hh:mm a')
      },
      {
        accessorKey: 'revenuePotential',
        header: 'Revenue',
        cell: (info) => `$${info.getValue<number>().toLocaleString()}`
      },
      {
        id: 'actions',
        header: '',
        cell: (info) => (
          <Menu>
            <MenuButton as={IconButton} aria-label="Row actions" icon={<FiMoreHorizontal />} variant="ghost" />
            <MenuList bg="gray.900" borderColor="whiteAlpha.200">
              <MenuItem
                icon={<FiEdit2 />}
                onClick={() => {
                  setActiveLead(info.row.original);
                  modal.onOpen();
                }}
              >
                Edit lead
              </MenuItem>
              <MenuItem icon={<FiMail />}>Send email</MenuItem>
              <MenuItem
                icon={<FiTrash />}
                onClick={() => {
                  removeLead([info.row.original.id]);
                  toast({ title: 'Lead removed', status: 'info' });
                }}
              >
                Delete
              </MenuItem>
            </MenuList>
          </Menu>
        )
      }
    ],
    [leads, selected, modal, removeLead, toast]
  );

  const table = useReactTable({
    data: leads,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel()
  });

  const bulkSelectedIds = Object.entries(selected)
    .filter(([, value]) => value)
    .map(([key]) => key);

  const handleBulkDelete = () => {
    removeLead(bulkSelectedIds);
    setSelected({});
    toast({ title: 'Bulk delete complete', status: 'warning' });
  };

  return (
    <Box p={6} bg="whiteAlpha.100" borderRadius="2xl" borderWidth="1px" borderColor="whiteAlpha.200">
      <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" gap={4} mb={6}>
        <Stack direction={{ base: 'column', md: 'row' }} spacing={3} align="center">
          <Button leftIcon={<FiFilter />} variant="outline" colorScheme="purple">
            Filter views
          </Button>
          <Select
            placeholder="Status"
            value=""
            onChange={(event) =>
              updateFilters({ status: event.target.value ? [event.target.value as Lead['status']] : [] })
            }
            bg="blackAlpha.500"
          >
            <option value="Booked">Booked</option>
            <option value="No show">No show</option>
            <option value="Customer">Customer</option>
            <option value="Can't buy right now">Can't buy right now</option>
          </Select>
          <Select
            placeholder="Source"
            value={filters.source === 'All' ? '' : filters.source}
            onChange={(event) =>
              updateFilters({ source: (event.target.value as Lead['source']) || 'All' })
            }
            bg="blackAlpha.500"
          >
            <option value="Instagram">Instagram</option>
            <option value="YouTube">YouTube</option>
            <option value="Skool">Skool</option>
            <option value="Referral">Referral</option>
            <option value="Other">Other</option>
          </Select>
        </Stack>
        <HStack>
          <Menu>
            <MenuButton as={Button} rightIcon={<FiChevronDown />} colorScheme="purple">
              Bulk actions
            </MenuButton>
            <MenuList bg="gray.900" borderColor="whiteAlpha.200">
              <MenuItem icon={<FiMail />}>Launch email campaign</MenuItem>
              <MenuItem icon={<FiEdit2 />}>Update status</MenuItem>
              <MenuItem icon={<FiTrash />} onClick={handleBulkDelete}>
                Delete selected
              </MenuItem>
            </MenuList>
          </Menu>
          <Button colorScheme="purple">Export CSV</Button>
        </HStack>
      </Flex>
      <Box overflowX="auto">
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    style={{ textAlign: 'left', padding: '12px', fontSize: '0.85rem', color: '#94a3b8' }}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} style={{ padding: '12px' }}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Box>
      <Flex mt={4} justify="space-between" align="center">
        <Text fontSize="sm" color="whiteAlpha.600">
          {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} -
          {Math.min(
            (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
            table.getFilteredRowModel().rows.length
          )}{' '}
          of {table.getFilteredRowModel().rows.length}
        </Text>
        <HStack>
          <Button
            size="sm"
            onClick={() => table.previousPage()}
            isDisabled={!table.getCanPreviousPage()}
            variant="outline"
          >
            Previous
          </Button>
          <Button size="sm" onClick={() => table.nextPage()} isDisabled={!table.getCanNextPage()} variant="outline">
            Next
          </Button>
        </HStack>
      </Flex>
      <LeadModal isOpen={modal.isOpen} onClose={modal.onClose} lead={activeLead} />
    </Box>
  );
};
