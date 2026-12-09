import '@testing-library/jest-dom';

// jsdom has no IntersectionObserver; framer-motion's whileInView needs one.
// This stub never fires, so in-view animations simply stay at `initial`.
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
globalThis.IntersectionObserver ??= IntersectionObserverStub;
