import { setActivePinia, createPinia } from 'pinia';
import { useInstrumentStore } from './instrumentStore';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import type { Instrument } from '@/types/instrument';

const createMockInstrument = (codeInstrument: string, name: string): Instrument => ({
  codeInstrument,
  name,
  shortName: name,
  countryName: 'Chile',
  countryCode: 'CL',
  currencyCode: 'CLP',
  currencyName: 'Chilean Peso',
  currencySymbol: '$',
  marketName: 'Santiago Stock Exchange',
  marketCode: 'XSGO',
  marketCountryName: 'Chile',
  marketCountryCode: 'CL',
  marketCurrencyCode: 'CLP',
  marketCurrencyName: 'Chilean Peso',
  marketCurrencySymbol: '$',
  marketTimeZone: 'America/Santiago',
  marketOpen: '09:30',
  marketClose: '16:00',
  marketStatus: 'Open',
  marketStatusMessage: 'Market is open'
});

describe('Instrument Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    global.fetch = vi.fn().mockResolvedValue({
      json: vi.fn().mockResolvedValue({ data: {} })
    } as any);
  });

  it('initial state', () => {
    const store = useInstrumentStore();
    expect(store.instruments).toEqual([]);
    expect(store.selectedInstrument).toBeNull();
    expect(store.instrumentHistory).toBeNull();
    expect(store.instrumentSummary).toBeNull();
    expect(store.searchTerm).toBe('');
  });

  it('setInstruments', () => {
    const store = useInstrumentStore();
    const instruments = [createMockInstrument('A', 'A'), createMockInstrument('B', 'B')];
    store.instruments = instruments;
    expect(store.instruments).toEqual(instruments);
  });

  it('selectInstrument', () => {
    const store = useInstrumentStore();
    const instruments = [createMockInstrument('A', 'A'), createMockInstrument('B', 'B')];
    store.instruments = instruments;
    store.selectInstrument('A');
    expect(store.selectedInstrument).toEqual(instruments[0]);
  });

  it('setSearchTerm', () => {
    const store = useInstrumentStore();
    store.setSearchTerm('test');
    expect(store.searchTerm).toBe('test');
  });

  it('filteredInstruments', () => {
    const store = useInstrumentStore();
    const instruments = [createMockInstrument('A', 'Apple'), createMockInstrument('B', 'Banana')];
    store.instruments = instruments;
    store.setSearchTerm('apple');
    expect(store.filteredInstruments).toEqual([instruments[0]]);
  });
});
