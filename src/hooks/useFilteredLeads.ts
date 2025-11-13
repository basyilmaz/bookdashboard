import { useMemo } from 'react';
import { isAfter, isBefore, parseISO } from 'date-fns';
import { useLeadStore } from '../store/useLeadStore';

export const useFilteredLeads = () => {
  const { leads, filters } = useLeadStore((state) => ({ leads: state.leads, filters: state.filters }));

  const filtered = useMemo(() => {
    return leads.filter((lead) => {
      const matchesQuery = filters.query
        ? [lead.name, lead.email, lead.phone, lead.id]
            .join(' ')
            .toLowerCase()
            .includes(filters.query.toLowerCase())
        : true;

      const matchesStatus = filters.status.length ? filters.status.includes(lead.status) : true;
      const matchesSource = filters.source === 'All' ? true : lead.source === filters.source;

      const from = filters.dateRange.from ? parseISO(filters.dateRange.from) : null;
      const to = filters.dateRange.to ? parseISO(filters.dateRange.to) : null;
      const bookedDate = parseISO(lead.dateBooked);

      const matchesDate =
        (!from || !isBefore(bookedDate, from)) && (!to || !isAfter(bookedDate, to));

      return matchesQuery && matchesStatus && matchesSource && matchesDate;
    });
  }, [leads, filters]);

  return filtered;
};
