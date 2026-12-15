import { useSyncExternalStore } from 'react';

export interface Celebration { id: number; kind: 'level' | 'goal' | 'streak' | 'achievement'; title: string; text: string; icon: string }

let list: Celebration[] = [];
let seq = 0;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

export function celebrate(c: Omit<Celebration, 'id'>) {
  list = [...list, { ...c, id: ++seq }];
  emit();
}
export function dismiss(id: number) { list = list.filter((c) => c.id !== id); emit(); }
export const useCelebrations = () => useSyncExternalStore((cb) => (subs.add(cb), () => subs.delete(cb)), () => list);
