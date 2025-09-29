export interface Instrument {
  codeInstrument: string;
  name: string;
  shortName: string;
  countryName: string;
  countryCode: string;
  currencyCode: string;
  currencyName: string;
  currencySymbol: string;
  marketName: string;
  marketCode: string;
  marketCountryName: string;
  marketCountryCode: string;
  marketCurrencyCode: string;
  marketCurrencyName: string;
  marketCurrencySymbol: string;
  marketTimeZone: string;
  marketOpen: string;
  marketClose: string;
  marketStatus: string;
  marketStatusMessage: string;
}

export interface PriceData {
  datetimeLastPrice: string;
  datetimeLastPriceTs?: number;
  lastPrice: number;
  highPrice: number;
  lowPrice: number;
  openPrice: number;
  closePrice: number;
  volume: number;
  volumeMoney: number;
  performanceRelative: number;
  performanceAbsolute: number;
  tend: string;
  maxDay?: number;
  minDay?: number;
  max52W?: number;
  min52W?: number;
}

export interface InstrumentSummary {
  info: Instrument;
  price: PriceData;
}

export interface HistoryData {
  info: Instrument;
  chart: PriceData[];
}

import type { IndexInfo } from '@/stores/instrumentStore';

export interface InstrumentState {
  instruments: Instrument[];
  selectedInstrument: Instrument | null;
  instrumentHistory: HistoryData | null;
  instrumentSummary: InstrumentSummary | null;
  searchTerm: string;
  currentIndex: string;
  availableIndexes: IndexInfo[];
}