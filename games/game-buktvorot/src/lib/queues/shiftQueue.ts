/** Consume head letter; returns new queue (immutable). */
export function shiftQueue(queue: string[]): string[] {
  if (queue.length === 0) return queue;
  return queue.slice(1);
}

export function queueHead(queue: string[]): string | undefined {
  return queue[0];
}
