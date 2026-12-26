import { Board, CreateBoardDTO } from '@/entities/boards/model/types';

export async function createBoard(data: CreateBoardDTO): Promise<Board> {
  const res = await fetch('/api/boards', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const errBody = await res.json().catch(() => null);
    throw new Error(errBody?.error?.message ?? 'Failed to create pin');
  }
  const body: Board = await res.json();
  return body;
}
