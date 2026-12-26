import { Pin } from '@/entities/pin/model/types';

export type Board = {
  id: number;
  title: string;
  pins: Pin[];
  owner_id: number;
  is_private: boolean;
};

export type BoardWithRecentPins = Board & {
  recent_pins: Pin[];
};

export type CreateBoardDTO = Pick<Board, 'title' | 'is_private'>;
