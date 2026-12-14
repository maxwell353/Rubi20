import { accountPost } from './api';

export type SharedSheet = { name: string; sections: Record<string, string> };
export type Player = { player: string; sheet: SharedSheet | null; updated: string };
export type Invitation = { id: number; campaign: string; master: string; character: string; name: string };

type Actions = {
  mine: {};
  roster: { key: string };
  invite: { key: string; name: string; username: string };
  share: { id: number; character: string; sheet: SharedSheet };
  sync: { id: number; character: string; sheet: SharedSheet };
  leave: { id: number };
  close: { key: string };
  rename: { key: string; name: string };
};

export async function party<A extends keyof Actions>(account: number, action: A, payload: Actions[A]):
Promise<A extends 'mine' ? Invitation[] : A extends 'roster' | 'invite' ? Player[] : void> {
  type Items = A extends 'mine' ? Invitation[] : A extends 'roster' | 'invite' ? Player[] : void;
  const result = await accountPost<{ items: Items }>(account, `party/${action}`, payload);
  return result.items;
}
