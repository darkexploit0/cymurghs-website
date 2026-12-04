type ScrollSubscriber = (scrollY: number) => void;

const subscribers = new Set<ScrollSubscriber>();
let frameId: number | null = null;
let isListening = false;

function notifySubscribers() {
  frameId = null;
  const scrollY = window.scrollY;

  subscribers.forEach((subscriber) => {
    subscriber(scrollY);
  });
}

function handleScroll() {
  if (frameId !== null) return;
  frameId = window.requestAnimationFrame(notifySubscribers);
}

function startListening() {
  if (isListening || typeof window === "undefined") return;
  window.addEventListener("scroll", handleScroll, { passive: true });
  isListening = true;
}

function stopListening() {
  if (!isListening || typeof window === "undefined") return;
  window.removeEventListener("scroll", handleScroll);
  if (frameId !== null) {
    window.cancelAnimationFrame(frameId);
    frameId = null;
  }
  isListening = false;
}

export function subscribeToScroll(subscriber: ScrollSubscriber) {
  subscribers.add(subscriber);
  startListening();

  if (typeof window !== "undefined") {
    subscriber(window.scrollY);
  }

  return () => {
    subscribers.delete(subscriber);
    if (subscribers.size === 0) stopListening();
  };
}
