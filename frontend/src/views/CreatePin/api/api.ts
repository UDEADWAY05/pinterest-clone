// import { ApiResponse } from '@/shared/types/response';
import { CreatePinRequest, PresignRequest, PresignResult } from '../model/types';
import { Pin } from '@/entities/pin/model/types';
import { useMutation, useQueryClient } from '@tanstack/react-query';

/** Получить presigned URL для загрузки изображения. */

export async function presignUpload(req: PresignRequest): Promise<PresignResult> {
  const res = await fetch('/api/uploads/presign', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(req),
  });
  if (!res.ok) throw new Error('Failed to get upload URL');
  const body: PresignResult = await res.json();
  return body;
}

/** Загрузить файл в S3 по presigned URL. */
export async function uploadFile(uploadUrl: string, file: File): Promise<void> {
  const res = await fetch(uploadUrl, {
    method: 'PUT',
    body: file,
    headers: { 'Content-Type': file.type },
  });
  if (!res.ok) throw new Error('Failed to upload file');
}

export async function createPinRequest(req: CreatePinRequest): Promise<Pin> {
  const res = await fetch('/api/pins/create', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(req),
  });
  if (!res.ok) {
    const errBody = await res.json().catch(() => null);
    throw new Error(errBody?.error?.message ?? 'Failed to create pin');
  }
  const body: Pin = await res.json();
  return body;
}

export const useCreatePin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (req: CreatePinRequest) => createPinRequest(req),
    onSuccess: () => {
      // Автоматически инвалидируем ленту пинов после создания
      queryClient.invalidateQueries({ queryKey: ['pins', 'feed'] });
    },
  });
};
