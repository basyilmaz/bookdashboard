import { create } from 'zustand';
import { differenceInMinutes, parseISO } from 'date-fns';
import { leads as seedLeads } from '../data/leads';
import { Lead, LeadSource, LeadStatus } from '../types';

export interface LeadFilters {
  query: string;
  status: LeadStatus[];
  source: LeadSource | 'All';
  dateRange: { from?: string; to?: string };
}

interface LeadStore {
  leads: Lead[];
  filters: LeadFilters;
  updateFilters: (filters: Partial<LeadFilters>) => void;
  updateLead: (id: string, patch: Partial<Lead>) => void;
  removeLead: (ids: string[]) => void;
  computed: {
    totalLeads: number;
    bookedThisMonth: number;
    conversionRate: number;
    noShowRate: number;
    revenuePipeline: number;
    avgResponseMinutes: number;
    sourceBreakdown: Record<string, number>;
  };
}

const initialFilters: LeadFilters = {
  query: '',
  status: [],
  source: 'All',
  dateRange: {}
};

export const useLeadStore = create<LeadStore>((set, get) => ({
  leads: seedLeads,
  filters: initialFilters,
  updateFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
  updateLead: (id, patch) =>
    set((state) => ({ leads: state.leads.map((lead) => (lead.id === id ? { ...lead, ...patch } : lead)) })),
  removeLead: (ids) => set((state) => ({ leads: state.leads.filter((lead) => !ids.includes(lead.id)) })),
  computed: {
    get totalLeads() {
      return get().leads.length;
    },
    get bookedThisMonth() {
      const now = new Date();
      return get().leads.filter((lead) => {
        const booked = parseISO(lead.dateBooked);
        return booked.getMonth() === now.getMonth() && booked.getFullYear() === now.getFullYear();
      }).length;
    },
    get conversionRate() {
      const totalBooked = get().leads.filter((lead) => lead.status === 'Booked' || lead.status === 'Customer').length;
      const totalCustomers = get().leads.filter((lead) => lead.status === 'Customer').length;
      return totalBooked === 0 ? 0 : totalCustomers / totalBooked;
    },
    get noShowRate() {
      const totalBooked = get().leads.filter((lead) => lead.status === 'Booked' || lead.status === 'No show').length;
      const noShows = get().leads.filter((lead) => lead.status === 'No show').length;
      return totalBooked === 0 ? 0 : noShows / totalBooked;
    },
    get revenuePipeline() {
      return get().leads.reduce((sum, lead) => sum + lead.revenuePotential, 0);
    },
    get avgResponseMinutes() {
      const durations = get().leads.map((lead) =>
        differenceInMinutes(parseISO(lead.dateBooked), parseISO(lead.createdAt))
      );
      if (!durations.length) return 0;
      return durations.reduce((sum, value) => sum + value, 0) / durations.length;
    },
    get sourceBreakdown() {
      return get().leads.reduce<Record<string, number>>((acc, lead) => {
        acc[lead.source] = (acc[lead.source] ?? 0) + 1;
        return acc;
      }, {});
    }
  }
}));
