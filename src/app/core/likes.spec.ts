import { TestBed } from '@angular/core/testing';
import { LikesService } from './likes';
import { CatalogItem } from './product';

const item = (...ids: string[]) => ({ id: ids[0], ids, name: ids[0] }) as CatalogItem;

describe('me gusta', () => {
  beforeEach(() => localStorage.clear());

  it('marca, desmarca y lista primero el último', () => {
    const likes = TestBed.inject(LikesService);
    const [a, b] = [item('a'), item('b')];
    likes.toggle(a);
    likes.toggle(b);
    expect(likes.pick([a, b])).toEqual([b, a]);
    likes.toggle(a);
    expect(likes.pick([a, b])).toEqual([b]);
  });

  it('sigue marcado si el producto agrupa otra unidad', () => {
    const likes = TestBed.inject(LikesService);
    likes.toggle(item('a'));
    expect(likes.has(item('z', 'a'))).toBe(true);
  });
});
