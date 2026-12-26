import { fetchUserBoards } from '@/entities/boards';
import { BoardWithRecentPins, CreateBoardDTO } from '@/entities/boards/model/types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createBoard } from './api.server';

const STALE_TIME = 5 * 60 * 1000;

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
