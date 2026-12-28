'use client';

import { BoardWithRecentPins } from '@/entities/boards/model/types';
import { useBoards } from '../api/api.client';
import { BoardCard } from './BoardCard';
import { CreateButtonBoard } from './CreateButtonBoard';

interface UserBoardsWidgetProps {
  initialData: BoardWithRecentPins[] | null;
  userId: number;
  isCurrentUser: boolean;
}

export const UserBoardsWidget = ({ initialData, userId, isCurrentUser }: UserBoardsWidgetProps) => {
  const { data: boards, isLoading } = useBoards(userId, initialData);

  if (!boards || isLoading) return 'Loading...';

  return (
    <>
      <div className="flex flex-row gap-4">
        <h3 className="text-3xl">Ваши доски</h3>
      </div>

      <div className="flex flex-wrap gap-4">
        {boards.map((board) => (
          <BoardCard isCurrentUser={isCurrentUser} key={`boardCard-` + board.id} board={board} />
        ))}
        {isCurrentUser && <CreateButtonBoard userId={userId} />}
      </div>
    </>
  );
};
