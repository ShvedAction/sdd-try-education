import type { Direction, DirectionQueues } from '../../types';
import { getQueueDisplayOrder } from '../../lib/queues/getQueueDisplayOrder';
import styles from './ControlMap.module.css';

export interface ControlMapProps {
  queues: DirectionQueues;
  inputBlocked?: boolean;
}

function QueueArm({
  direction,
  queue,
  layout,
}: {
  direction: Direction;
  queue: string[];
  layout: 'column' | 'rowLeft' | 'rowRight';
}) {
  const display = getQueueDisplayOrder(direction, queue);
  const layoutClass =
    layout === 'column'
      ? styles.armColumn
      : layout === 'rowLeft'
        ? styles.armRowLeft
        : styles.armRowRight;

  return (
    <div className={layoutClass}>
      {display.map((letter, i) => {
        const isHead = letter === queue[0];
        return (
          <span key={`${direction}-${i}`} className={isHead ? styles.cellHead : styles.cell}>
            {letter}
          </span>
        );
      })}
    </div>
  );
}

export function ControlMap({ queues, inputBlocked = false }: ControlMapProps) {
  return (
    <div
      className={`${styles.map} ${inputBlocked ? styles.mapBlocked : ''}`}
      data-testid="control-map"
      aria-label="Карта управления"
    >
      <div />
      <QueueArm direction="up" queue={queues.up} layout="column" />
      <div />
      <QueueArm direction="left" queue={queues.left} layout="rowLeft" />
      <div className={styles.center}>
        <span className={styles.centerMark}>✕</span>
      </div>
      <QueueArm direction="right" queue={queues.right} layout="rowRight" />
      <div />
      <QueueArm direction="down" queue={queues.down} layout="column" />
      <div />
    </div>
  );
}
