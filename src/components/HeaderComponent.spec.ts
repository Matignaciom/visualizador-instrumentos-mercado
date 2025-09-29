import { mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import HeaderComponent from './HeaderComponent.vue';
import { useInstrumentStore } from '../stores/instrumentStore';
import { describe, it, expect, beforeEach } from 'vitest';
import type { Instrument, PriceData } from '@/types/instrument';

const createMockInstrument = (): Instrument => ({
  codeInstrument: 'TEST',
  name: 'Test Instrument',
  shortName: 'TEST',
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

const createMockPriceData = (): PriceData => ({
  datetimeLastPrice: '2023-01-01T10:00:00Z',
  lastPrice: 123,
  highPrice: 125,
  lowPrice: 120,
  openPrice: 122,
  closePrice: 123,
  volume: 1000,
  volumeMoney: 123000,
  performanceRelative: 1.23,
  performanceAbsolute: 1.5,
  tend: 'up'
});

describe('HeaderComponent', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('renders select instrument message', () => {
    const wrapper = mount(HeaderComponent);
    expect(wrapper.text()).toContain('Seleccione otro índice o instrumento');
  });

  it('renders instrument data', () => {
    const store = useInstrumentStore();
    store.selectedInstrument = createMockInstrument();
    store.instrumentSummary = {
      info: createMockInstrument(),
      price: createMockPriceData()
    };
    const wrapper = mount(HeaderComponent);
    expect(wrapper.text()).toContain('Test Instrument');
    expect(wrapper.text()).toContain('123');
    expect(wrapper.text()).toContain('1.23%');
  });
});
