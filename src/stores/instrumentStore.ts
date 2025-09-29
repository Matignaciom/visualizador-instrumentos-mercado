import { defineStore } from 'pinia';
import type { Instrument, InstrumentState, HistoryData, InstrumentSummary } from '@/types/instrument';

export interface IndexInfo {
  id: string;
  name: string;
  dataFile: string;
}

export const useInstrumentStore = defineStore('instrument', {
  state: (): InstrumentState => ({
    instruments: [],
    selectedInstrument: null,
    instrumentHistory: null,
    instrumentSummary: null,
    searchTerm: '',
    currentIndex: 'IPSA',
    availableIndexes: [
      { id: 'IPSA', name: 'IPSA', dataFile: 'constituensList.json' },
      { id: 'IGPA', name: 'IGPA', dataFile: 'constituensList.json' },
      { id: 'NASDAQ', name: 'NASDAQ', dataFile: 'constituensList.json' }
    ],
  }),
  getters: {
    getInstrumentById: (state) => (id: string): Instrument | undefined => {
      return state.instruments.find((instrument) => instrument.codeInstrument === id);
    },
    filteredInstruments: (state): Instrument[] => {
      if (!state.searchTerm) {
        return state.instruments;
      }
      return state.instruments.filter(instrument =>
        instrument.name.toLowerCase().includes(state.searchTerm.toLowerCase())
      );
    },
  },
  actions: {
    setSearchTerm(term: string): void {
      this.searchTerm = term;
    },
    async fetchInstruments(): Promise<void> {
      try {
        if (this.currentIndex === 'IPSA') {
          const response = await fetch('/data/constituyentes/constituensList.json');
          const data = await response.json();
          this.instruments = data.data.constituents;
          
          this.selectedInstrument = data.data.constituents.find((inst: Instrument) => inst.codeInstrument === 'IPSA');
          if (!this.selectedInstrument && data.data.constituents.length > 0) {
            this.selectedInstrument = data.data.constituents[0];
          }
          if (this.selectedInstrument) {
            this.fetchInstrumentDetails(this.selectedInstrument.codeInstrument);
          }
        } else {
          this.instruments = [];
          this.selectedInstrument = null;
          this.instrumentHistory = null;
          this.instrumentSummary = null;
          console.warn(`No hay datos disponibles para el índice ${this.currentIndex}`);
        }
      } catch (error) {
        console.error('Error fetching instruments:', error);
      }
    },
    async fetchInstrumentDetails(instrumentId: string): Promise<void> {
      try {
        const summaryResponse = await fetch(`/data/resumen/${instrumentId}.json`);
        
        if (summaryResponse.ok && summaryResponse.headers.get('content-type')?.includes('application/json')) {
          const summaryData = await summaryResponse.json();
          this.instrumentSummary = summaryData.data;
        } else {
          console.warn(`No data available for instrument: ${instrumentId}`);
          this.instrumentSummary = null;
        }

        const historyResponse = await fetch(`/data/history/history-${instrumentId}.json`);
        
        if (historyResponse.ok && historyResponse.headers.get('content-type')?.includes('application/json')) {
          const historyData = await historyResponse.json();
          this.instrumentHistory = historyData.data;
        } else {
          console.warn(`No history data available for instrument: ${instrumentId}`);
          this.instrumentHistory = null;
        }
      } catch (error) {
        console.error('Error fetching instrument details:', error);
        this.instrumentSummary = null;
        this.instrumentHistory = null;
      }
    },
    selectInstrument(instrumentId: string): void {
      const instrument = this.instruments.find((inst: Instrument) => inst.codeInstrument === instrumentId);
      if (instrument) {
        this.selectedInstrument = instrument;
        this.fetchInstrumentDetails(instrumentId);
      }
    },

    setCurrentIndex(indexId: string): void {
      this.currentIndex = indexId;
      this.instruments = [];
      this.selectedInstrument = null;
      this.instrumentHistory = null;
      this.instrumentSummary = null;
      this.fetchInstruments();
    },
  },
});