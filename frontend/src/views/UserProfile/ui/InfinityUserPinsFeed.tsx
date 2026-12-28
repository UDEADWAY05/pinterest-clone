'use client';

import { useInfinitePins } from '@/entities/pin';
import { Pin } from '@/entities/pin/model/types';
import { ApiPaginatedResponse } from '@/shared/types/response';
import { InfinitePinFeed } from '@/widgets/pin-feed/ui/PinFeed';

interface InfinitePinFeedWidgetProps {
  initialPages?: ApiPaginatedResponse<Pin>[];
  userId: number;
}

export const InfiniteUserSavePinFeed = ({ initialPages, userId }: InfinitePinFeedWidgetProps) => {
  const { data, isError, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useInfinitePins(initialPages, userId, 'saved');

  return (
    <InfinitePinFeed
      data={data}
      isError={isError}
      isLoading={isLoading}
      isFetchingNextPage={isFetchingNextPage}
      hasNextPage={hasNextPage}
      fetchNextPage={fetchNextPage}
    />
  );
};

export const InfiniteUserCreatedPinFeed = ({
  initialPages,
  userId,
}: InfinitePinFeedWidgetProps) => {
  const { data, isError, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useInfinitePins(initialPages, userId, 'created');

  return (
    <InfinitePinFeed
      data={data}
      isError={isError}
      isLoading={isLoading}
      isFetchingNextPage={isFetchingNextPage}
      hasNextPage={hasNextPage}
      fetchNextPage={fetchNextPage}
    />
  );
};
