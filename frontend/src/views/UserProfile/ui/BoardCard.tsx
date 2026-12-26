import { BoardWithRecentPins } from '@/entities/boards/model/types';
import { Pencil, Trash2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface BoardCardProps {
  board: BoardWithRecentPins;
  isCurrentUser: boolean;
}

export const BoardCard = ({ board, isCurrentUser }: BoardCardProps) => {
  return (
    <div
      className="flex h-48 overflow-hidden rounded-md w-fit group relative duration-300 image-shadow-wrapper"
      key={board.id}
    >
      <div className="absolute flex z-10 bottom-0 left-1 opacity-0 gap-2 rounded-lg px-1 py-1 group-hover:opacity-100 translate-y-2 ease-in-out group-hover:translate-y-0 w-fit h-fit  duration-300">
        <p>{board.title}</p>
      </div>
      {isCurrentUser && (
        <div className="absolute flex top-1 right-1 opacity-0 z-10 bg-white/70 gap-2 backdrop-blur-[5px] rounded-lg px-1 py-1 group-hover:opacity-100 -translate-y-2 ease-in-out group-hover:translate-y-0 w-fit h-fit  duration-300">
          <button className="text-zinc-700 hover:bg-gray-400/50 duration-300 px-1 z-10 rounded-md">
            <Pencil className="w-5 h-5" strokeWidth={2} />
          </button>
          <button className="text-zinc-700 hover:bg-gray-400/50 duration-300 p-1 z-10 rounded-md">
            <Trash2 className="w-5 h-5" strokeWidth={2} />
          </button>
        </div>
      )}
      <Link href={`/${board.owner_id}/${board.id}`} className="flex">
        {board.recent_pins?.[0]?.image_url ? (
          <Image
            width={192}
            height={192}
            alt="board cover"
            loading="eager"
            className="object-cover"
            src={board.recent_pins[0].image_url}
          />
        ) : (
          <div className="w-48 h-48 rounded-none border-r-2 bg-zinc-900 duration-300" />
        )}

        <div className="flex flex-col overflow-hidden">
          {board.recent_pins?.[1]?.image_url ? (
            <Image
              width={96}
              height={96}
              alt="board cover"
              loading="eager"
              className="object-cover h-24 w-24"
              src={board.recent_pins?.[1]?.image_url}
            />
          ) : (
            <div className="h-24 w-24 rounded-none border-b-2 bg-zinc-900 duration-300" />
          )}
          {board.recent_pins?.[2]?.image_url ? (
            <Image
              width={96}
              height={96}
              alt="board cover"
              loading="eager"
              className="object-cover h-24 w-24"
              src={board.recent_pins?.[2]?.image_url ?? ''}
            />
          ) : (
            <div className="h-24 w-24 rounded-none bg-zinc-900 duration-300" />
          )}
        </div>
      </Link>
    </div>
  );
};
