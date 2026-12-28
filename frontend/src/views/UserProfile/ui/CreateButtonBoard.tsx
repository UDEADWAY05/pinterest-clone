'use client';

import { CreateBoardDTO } from '@/entities/boards/model/types';
import { Button } from '@/shared/ui/button';
import { Checkbox } from '@/shared/ui/checkbox';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/ui/dialog';
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from '@/shared/ui/field';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Plus } from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
import { useCreateBoard } from '../api/api.client';
import { useState } from 'react';
import z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const BoardSchema = z.object({
  title: z.string().min(1, 'Минимальная длина 1 символ!'),
  is_private: z.boolean(),
});

export const CreateButtonBoard = ({ userId }: { userId: number }) => {
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateBoardDTO>({
    resolver: zodResolver(BoardSchema),
    defaultValues: {
      title: '',
      is_private: false,
    },
    mode: 'onChange',
  });
  const { mutate: createBoard, error } = useCreateBoard(userId);
  const [open, setOpen] = useState(false);
  const onClose = () => setOpen(false);

  const onSubmit = (data: CreateBoardDTO) =>
    createBoard(data, {
      onSuccess: onClose,
    });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <div
          className="flex h-48 overflow-hidden rounded-md w-fit group relative duration-300 image-shadow-wrapper cursor-pointer"
          key="create-board"
          onClick={() => setOpen(true)}
        >
          <div className="absolute flex z-10 bottom-0 opacity-0 gap-2 rounded-lg px-1 py-1 group-hover:opacity-100 translate-y-2 ease-in-out group-hover:translate-y-0 w-fit h-fit  duration-300">
            <p></p>
          </div>
          <div className="size-48 bg-zinc-800 border-r-2" />
          <div className="flex flex-col overflow-hidden">
            <div className="bg-zinc-800 size-24 border-b-2" />
            <div className="bg-zinc-800 size-24" />
          </div>
          <div className="absolute left-0 z-20 right-0 top-0 bottom-0 m-auto max-w-30 h-fit w-fit font-bold text-3xl cursor-pointer">
            <Plus size={50} />
          </div>
        </div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm ">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <DialogHeader>
            <DialogTitle>Создать доску</DialogTitle>
            <div
              className="flex h-48 overflow-hidden rounded-md w-fit group relative duration-300 mx-auto my-4 cursor-pointer"
              key="create-board"
            >
              <div className="absolute flex z-10 bottom-0 opacity-0 gap-2 rounded-lg px-1 py-1 group-hover:opacity-100 translate-y-2 ease-in-out group-hover:translate-y-0 w-fit h-fit  duration-300"></div>
              <div className="size-48 bg-zinc-800 border-r-2" />
              <div className="flex flex-col overflow-hidden">
                <div className="bg-zinc-800 size-24 border-b-2" />
                <div className="bg-zinc-800 size-24" />
              </div>
            </div>
            <DialogDescription>
              Доска позволяет объединить несколько пинов в одну коллекцию
            </DialogDescription>

            {/*<DialogDescription>
              Make changes to your profile here. Click save when you&apos;re done.
            </DialogDescription>*/}
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="title">Название доски</Label>
              <Input {...register('title')} id="title" name="title" />
              {errors.title?.message && (
                <span className="text-red-500">{errors.title?.message}</span>
              )}
            </Field>
            <Field orientation="horizontal">
              <Controller
                name="is_private"
                control={control}
                render={({ field }) => (
                  <Checkbox
                    id={field.name}
                    name={field.name}
                    onCheckedChange={field.onChange}
                    checked={field.value}
                  />
                )}
              />
              <FieldContent>
                <FieldLabel htmlFor="is_private">Сделать эту доску частной</FieldLabel>
                <FieldDescription>
                  Доски по умолчанию являются общедоступными, и любой пользователь может их увидеть.
                  Частные доски видит только автор.
                </FieldDescription>
              </FieldContent>
            </Field>
          </FieldGroup>
          {error?.message && <span className="text-red-500">{error.message}</span>}
          <DialogFooter>
            <DialogClose>Cancel</DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
