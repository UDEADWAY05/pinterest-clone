import { fetchUserBoards } from '@/entities/boards';
import { fetchUserById } from '@/entities/user/api/api.server';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import './style.css';
import { InfiniteUserCreatedPinFeed } from './InfinityUserPinsFeed';
import { Button } from '@/shared/ui/button';
import { UserBoardsWidget } from './BoardsWidget';
import Link from 'next/link';

type Props = {
  params: Promise<{ id: string }>;
};

export const UserProfilePage = async ({ params }: Props) => {
  const { id } = await params;
  const numId = Number(id);
  if (!id || Number.isNaN(numId)) return notFound();
  const user = await fetchUserById(numId);
  const boards = await fetchUserBoards(numId);

  return (
    <div className="max-w-400 flex flex-col m-auto px-5 gap-10">
      <div className="flex flex-wrap gap-4 rounded-2xl w-full justify-between">
        <div className=" flex flex-wrap items-center justify-center  rounded-full">
          <div className=" border-2 m-4 rounded-full">
            <div className="rounded-full overflow-hidden">
              {user && (
                <Image
                  width={128}
                  height={128}
                  className="size-128px"
                  alt="user avatar"
                  loading="eager"
                  src={user.avatar_url ?? ''}
                />
              )}
            </div>
          </div>
          <div className="mx-5">
            <h1 className="text-2xl font-semibold">{user?.display_name}</h1>
            <p>
              {user?.followers_count} followers | {user?.following_count} following
            </p>
            <p>{user?.pins_count} pins</p>
            {user?.bio && <p>{user.bio}</p>}
          </div>
        </div>

        {user?.is_current_user && (
          <Button asChild>
            <Link href={'/settings'} className="self-end justify-self-end">
              Редактировать
            </Link>
          </Button>
        )}
      </div>
      <UserBoardsWidget
        isCurrentUser={!!user?.is_current_user}
        initialData={boards}
        userId={numId}
      />
      <h3 className="text-3xl">{user?.is_current_user ? 'Ваши пины' : 'Пины'}</h3>
      {user && <InfiniteUserCreatedPinFeed userId={numId} />}
    </div>
  );
};
