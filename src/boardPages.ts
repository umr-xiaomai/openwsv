import { BOARDS, DEFAULT_BOARD, findBoard, isPending } from './data/openwsv';

export function boardPageFile(boardId: string): string {
  return boardId === DEFAULT_BOARD ? 'index.html' : `leaderboard-${boardId.replaceAll('_', '-')}.html`;
}

export function boardHref(boardId: string): string {
  return `${boardId === DEFAULT_BOARD ? './' : `./${boardPageFile(boardId)}`}#leaderboard`;
}

export function boardIdFromPath(path: string): string {
  const file = path.split('/').pop();
  return BOARDS.find((board) => boardPageFile(board.id) === file)?.id ?? DEFAULT_BOARD;
}

export function boardPageMetadata(boardId: string): { title: string; description: string } {
  const board = findBoard(boardId);
  if (!board || board.id === DEFAULT_BOARD) {
    return {
      title: 'OpenWSV | World-State Vision Benchmark',
      description: 'OpenWSV benchmarks how VLMs and structured world-state models understand spatial relations and state change. Compare accuracy, coverage, and 95% confidence intervals.',
    };
  }
  const summary = isPending(board)
    ? `OpenWSV ${board.label} benchmark. Scores are pending.`
    : `Compare model accuracy, coverage, and 95% confidence intervals on OpenWSV ${board.label}.`;
  return {
    title: `${board.label} Leaderboard | OpenWSV`,
    description: board.note ? `${summary} ${board.note}` : summary,
  };
}
