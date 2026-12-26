import { fetchBoardById } from '@/entities/boards/model/api';
import { notFound } from 'next/navigation';

type Props = {
  params: Promise<{ id: string; boardID: string }>;
};

export const BoardPage = async ({ params }: Props) => {
  const { boardID } = await params;
  const numID = Number(boardID);
  if (isNaN(numID)) return <div>Not Valid id</div>;
  const board = await fetchBoardById(numID);
  // const pins = await fetchBoardById(numID);
  if (!board) return notFound();

  return (
    <div className="max-w-400 flex flex-col m-auto px-5 gap-10">
      <h1 className="text-4xl">{board?.title}</h1>
    </div>
  );
};
