import { mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import App from './App.vue';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('App Integration', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('renders main application components', async () => {
    const wrapper = mount(App);
    await new Promise(resolve => setTimeout(resolve, 500));

    const header = wrapper.findComponent({ name: 'HeaderComponent' });
    expect(header.exists()).toBe(true);

    const searchBar = wrapper.findComponent({ name: 'SearchBarComponent' });
    expect(searchBar.exists()).toBe(true);

    const instrumentList = wrapper.findComponent({ name: 'InstrumentListComponent' });
    expect(instrumentList.exists()).toBe(true);

    const appText = wrapper.text();
    expect(appText).toContain('IPSA');
  });
});