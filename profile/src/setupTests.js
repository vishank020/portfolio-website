import '@testing-library/jest-dom/vitest';

// jsdom does not implement scrolling APIs used by App side effects.
Object.defineProperty(window, 'scrollTo', {
  value: vi.fn(),
  writable: true,
});

// jsdom has no IntersectionObserver (framer-motion's whileInView needs it).
class MockIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() { return []; }
}
window.IntersectionObserver = MockIntersectionObserver;
