// Tiny shared state between the GSAP master timeline (writes) and React / R3F (reads).
type Listener = () => void;

export const live = {
  scene: 'hello',
  work: 0, // 0..projects-1, float: which project card is in front
  workOn: false,
  orbOn: false,
  place: 0,
  playing: false,
};

const listeners = new Set<Listener>();
export function subscribe(fn: Listener) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
export function emit() {
  listeners.forEach((l) => l());
}

export function setScene(id: string) {
  if (live.scene === id) return;
  live.scene = id;
  emit();
}

export function setPlace(i: number) {
  if (live.place === i) return;
  live.place = i;
  emit();
}
