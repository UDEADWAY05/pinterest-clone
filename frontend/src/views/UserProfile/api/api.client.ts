'use client';
import { fetchUserBoards } from '@/entities/boards';
import { BoardWithRecentPins, CreateBoardDTO, Board } from '@/entities/boards/model/types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

const STALE_TIME = 5 * 60 * 1000;
const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL ?? 'http://localhost:8080';
const baseUrl = typeof window === 'undefined' ? BACKEND_URL : '';

export async function createBoard(data: CreateBoardDTO): Promise<Board> {
  const res = await fetch(`${baseUrl}/api/boards`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const errBody = await res.json().catch(() => null);
    throw new Error(errBody?.error?.message ?? 'Failed to create board');
  }
  const body: Board = await res.json();
  return body;
}

export const useCreateBoard = (userId: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (req: CreateBoardDTO) => createBoard(req),
    networkMode: 'always',
    // retry: 3,
    onSuccess: () => {
      // Автоматически инвалидируем ленту пинов после создания
      queryClient.invalidateQueries({ queryKey: ['boards', userId] });
    },
  });
};

export const useBoards = (userId: number, initialData?: BoardWithRecentPins[] | null) => {
  return useQuery({
    queryKey: ['boards', userId],
    queryFn: () => fetchUserBoards(userId),
    initialData,
    staleTime: STALE_TIME,
  });
};
