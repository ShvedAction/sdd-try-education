import { labelMazeCells } from '../../cells/labelMazeCells';
import { getUnlockedLetters } from '../../curriculum/getUnlockedLetters';
import { CORE_LOOP_MAZE } from './coreLoopMaze';

/** Deterministic labels for spec 001 fixture maze (level 4 pool). */
export const CORE_LOOP_LABELS = labelMazeCells(CORE_LOOP_MAZE, getUnlockedLetters(4), 424242);
