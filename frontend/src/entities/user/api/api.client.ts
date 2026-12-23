import { useQuery } from '@tanstack/react-query';
import { User } from '../model/types';
import { fetchCurrentUser } from './api.server';

export const useCurrentUser = (initialData?: User | null) => {
  return useQuery({
    queryKey: ['user', 'currentUser'],
    queryFn: () => fetchCurrentUser(),
    initialData: initialData ?? undefined,
  });
};
