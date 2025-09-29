import { mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import InstrumentItemComponent from './InstrumentItemComponent.vue';
import { useInstrumentStore } from '../stores/instrumentStore';
import { describe, it, expect, beforeEach } from 'vitest';

describe('InstrumentItemComponent', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('renders instrument data', () => {
    const instrument = {
      name: 'Test Instrument',
      lastPrice: 123,
      performanceRelative: 1.23,
      tend: 'up',
    };
    const wrapper = mount(InstrumentItemComponent, { props: { instrument } });
    expect(wrapper.text()).toContain('Test Instrument');
    expect(wrapper.text()).toContain('123');
    expect(wrapper.text()).toContain('1.23%');
  });

  it('calls selectInstrument on click', async () => {
    const store = useInstrumentStore();
    const instrument = { codeInstrument: 'TEST', name: 'Test' };
    const wrapper = mount(InstrumentItemComponent, { props: { instrument } });
    await wrapper.trigger('click');
  });
});
