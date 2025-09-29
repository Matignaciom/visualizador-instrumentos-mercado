import { mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import InstrumentListComponent from './InstrumentListComponent.vue';
import { useInstrumentStore } from '../stores/instrumentStore';
import { describe, it, expect, beforeEach } from 'vitest';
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

describe('InstrumentListComponent', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('renders a list of instruments', () => {
    const store = useInstrumentStore();
    store.instruments = [
      createMockInstrument('A', 'A'),
      createMockInstrument('B', 'B'),
    ];
    const wrapper = mount(InstrumentListComponent);
    const items = wrapper.findAllComponents({ name: 'InstrumentItemComponent' });
    expect(items.length).toBe(2);
  });
});
