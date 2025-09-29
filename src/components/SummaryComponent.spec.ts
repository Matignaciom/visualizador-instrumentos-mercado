import { mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import SummaryComponent from './SummaryComponent.vue';
import { useInstrumentStore } from '../stores/instrumentStore';
import { describe, it, expect, beforeEach } from 'vitest';
import type { PriceData, InstrumentSummary } from '@/types/instrument';

const createMockPriceData = (): PriceData => ({
  datetimeLastPrice: '2023-01-01T10:00:00Z',
  lastPrice: 100,
  highPrice: 105,
  lowPrice: 95,
  openPrice: 1,
  closePrice: 2,
  volume: 1000,
  volumeMoney: 5,
  performanceRelative: 5.0,
  performanceAbsolute: 5.0,
  tend: 'up',
  maxDay: 3,
  minDay: 4,
  max52W: 6,
  min52W: 7,
});

describe('SummaryComponent', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('renders no summary message', () => {
    const wrapper = mount(SummaryComponent);
    expect(wrapper.text()).toContain('No hay datos de resumen disponibles.');
  });

  it('renders summary data', () => {
    const store = useInstrumentStore();
    store.instrumentSummary = {
      info: {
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
      },
      price: createMockPriceData(),
    };
    const wrapper = mount(SummaryComponent);
    expect(wrapper.text()).toContain('Apertura: 1');
    expect(wrapper.text()).toContain('Cierre: 2');
  });
});
