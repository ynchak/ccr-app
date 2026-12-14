import { describe, expect, it } from 'vitest';
import { defaultSettings, readLegacySettings, type AppSettings } from '@/store/settings';
import { parseLines } from '../lines';
import { ActionError, type Action, type ActionResult } from '../types';
import {
  groupIdsBySource,
  openSourceAttributes,
  openSourcesWithCategory,
  openSourcesWithIds,
} from '../actions/sources';
import { goodsIdsFromLinks, goodsLinks, openGoodsEditor, openInConstructor, openToHide } from '../actions/goods';
import { findInCategory, findMoved } from '../actions/category';
import { splitColumn } from '../actions/text';
import { forms, pages } from '../registry';

const run = (action: Action, input: string, option?: string, settings: Partial<AppSettings> = {}) =>
  action(input, { option, settings: { ...defaultSettings, ...settings } });

const links = (result: ActionResult) => {
  if (result.type !== 'open') throw new Error('expected links');
  return result.links;
};
const text = (result: ActionResult) => {
  if (result.type !== 'copy') throw new Error('expected text');
  return result.text;
};
const ids = (n: number) => Array.from({ length: n }, (_, i) => String(1000 + i));

describe('parseLines', () => {
  it('handles Excel \\r\\n, blank lines and stray spaces', () => {
    expect(parseLines('1\r\n2\r\n\r\n 3 \n')).toEqual(['1', '2', '3']);
  });
});

describe('sources', () => {
  it('openSourcesWithIds: one tab per 50 ids, skips header', () => {
    const many = ids(51).join(', ');
    const result = links(run(openSourcesWithIds, `source\tid\n77\t1, 2\n88\t${many}`));
    expect(result).toEqual([
      'https://gomer.rozetka.company/gomer/items/source/77?ItemSearch[id]=1,2',
      `https://gomer.rozetka.company/gomer/items/source/88?ItemSearch[id]=${ids(50).join(',')}`,
      'https://gomer.rozetka.company/gomer/items/source/88?ItemSearch[id]=1050',
    ]);
  });

  it('openSourcesWithIds: line without ids is a readable error', () => {
    expect(() => run(openSourcesWithIds, '77')).toThrow(ActionError);
  });

  it('groupIdsBySource', () => {
    expect(text(run(groupIdsBySource, '1\tA\n2\tB\n3\tA'))).toBe('A\t1, 3\nB\t2');
  });

  it('openSourcesWithCategory needs a saved category', () => {
    expect(() => run(openSourcesWithCategory, '77')).toThrow(ActionError);
    const source = { by: 'category' as const, value: '42', paramValue: '' };
    expect(links(run(openSourcesWithCategory, '77\n88', undefined, { source }))).toEqual([
      'https://gomer.rozetka.company/gomer/items/source/77?rz_category_id=42',
      'https://gomer.rozetka.company/gomer/items/source/88?rz_category_id=42',
    ]);
  });

  it('openSourceAttributes by param / category / vendor', () => {
    expect(() => run(openSourceAttributes, '77')).toThrow(ActionError);
    const base = 'https://gomer.rozetka.company/gomer/sellers';
    expect(links(run(openSourceAttributes, '77', undefined, { source: { by: 'param', value: '5', paramValue: '' } }))).toEqual([
      `${base}/attributes/source/77?SyncSourceAttributeSearch[attribute_id_title]=5`,
    ]);
    expect(links(run(openSourceAttributes, '77', undefined, { source: { by: 'category', value: '42', paramValue: '5' } }))).toEqual([
      `${base}/attributes/source/77?SyncSourceAttributeSearch[rz_category_id]=42&SyncSourceAttributeSearch[attribute_id_title]=5`,
    ]);
    expect(links(run(openSourceAttributes, '77', undefined, { source: { by: 'vendor', value: 'Bosch', paramValue: '' } }))).toEqual([
      `${base}/vendors/source/77?SyncSourceVendorSearch[producer_title]=Bosch`,
    ]);
  });
});

describe('goods', () => {
  const builder =
    'https://gomer.rozetka.company/gomer/smart-folders/next-page?searchParams[0][field]=goods_id&searchParams[0][condition]=%3D&searchParams[0][value]=';

  it('openInConstructor: all / active, 2000 per tab', () => {
    expect(links(run(openInConstructor, '1\n2', 'all'))).toEqual([
      `${builder}1+2&pageCondition=all&page=0&pageSize=50&size=2000`,
    ]);
    expect(links(run(openInConstructor, '1', 'active'))).toEqual([
      `${builder}1&searchParams[1][field]=upload_status&searchParams[1][condition]=equal-value&searchParams[1][value]=2&pageCondition=all&page=0&pageSize=50&size=2000`,
    ]);
    expect(links(run(openInConstructor, ids(2001).join('\n'), 'all'))).toHaveLength(2);
  });

  it('openToHide: 150 per tab', () => {
    const result = links(run(openToHide, ids(151).join('\n')));
    expect(result).toHaveLength(2);
    expect(result[1]).toBe(`${builder}1150&pageCondition=all&page=0&pageSize=50&size=150`);
  });

  it('openGoodsEditor', () => {
    expect(links(run(openGoodsEditor, '5\n6'))).toEqual([
      'https://gomer.rozetka.company/goods/item/update?id=5',
      'https://gomer.rozetka.company/goods/item/update?id=6',
    ]);
  });

  it('goodsLinks and goodsIdsFromLinks round-trip', () => {
    const copied = text(run(goodsLinks, '361195185\n5'));
    expect(copied).toBe('https://rozetka.com.ua/ua/361195185/p361195185/\nhttps://rozetka.com.ua/ua/5/p5/');
    expect(text(run(goodsIdsFromLinks, copied))).toBe('361195185\n5');
    expect(text(run(goodsIdsFromLinks, 'https://rozetka.com.ua/361195185/p361195185/'))).toBe('361195185');
    expect(() => run(goodsIdsFromLinks, 'not a link')).toThrow(ActionError);
  });
});

describe('category', () => {
  it('findInCategory needs a saved category; ids or sources', () => {
    expect(() => run(findInCategory, '1', 'id')).toThrow(ActionError);
    expect(links(run(findInCategory, '1\n2', 'id', { categoryId: '42' }))).toEqual([
      'https://gomer.rozetka.company/gomer/smart-folders/next-page?searchParams%5Bid%3D1%5D%5Bfield%5D=goods_id&searchParams%5Bid%3D1%5D%5Bcondition%5D=%3D&searchParams%5Bid%3D1%5D%5Bvalue%5D=1 2&searchParams%5Bid%3D2%5D%5Bfield%5D=category&searchParams%5Bid%3D2%5D%5Bcondition%5D=%3D&searchParams%5Bid%3D2%5D%5Bvalue%5D=42&pageCondition=all&page=0&pageSize=50&size=500',
    ]);
    expect(links(run(findInCategory, '7', 'source', { categoryId: '42' }))[0]).toContain('%5Bfield%5D=sync_source_id');
  });

  it('findMoved', () => {
    expect(() => run(findMoved, '1')).toThrow(ActionError);
    expect(links(run(findMoved, '1\n2', undefined, { categoryId: '42' }))).toEqual([
      'https://gomer.rozetka.company/gomer/smart-folders/next-page?searchParams[id%3D1][field]=goods_id&searchParams[id%3D1][condition]=%3D&searchParams[id%3D1][value]=1 2&searchParams[id%3D2][field]=category&searchParams[id%3D2][condition]=%21%3D&searchParams[id%3D2][value]=42&pageCondition=all&page=0&pageSize=50&size=2000',
    ]);
  });
});

describe('splitColumn', () => {
  it('splits into columns like the old app (trailing comma after column 2+)', () => {
    expect(text(run(splitColumn, '1\n2\n3\n4\n5', '2'))).toBe('1\t3,\t5,\n2\t4,');
  });
});

describe('legacy settings', () => {
  const storage = (data: Record<string, string>) => ({ getItem: (k: string) => data[k] ?? null });

  it('reads the old localStorage keys', () => {
    expect(
      readLegacySettings(
        storage({
          'ccr-app': JSON.stringify({ settingsBy: 'category', value: '42', paramValue: '5' }),
          'ccr-app_checking': '99',
        })
      )
    ).toEqual({ source: { by: 'category', value: '42', paramValue: '5' }, categoryId: '99' });
  });

  it('returns null when there is nothing to migrate, survives bad JSON', () => {
    expect(readLegacySettings(storage({}))).toBeNull();
    expect(readLegacySettings(storage({ 'ccr-app': '{oops' }))).toEqual(defaultSettings);
  });
});

describe('registry', () => {
  it('every page refers to existing forms', () => {
    for (const page of Object.values(pages)) {
      for (const id of page.columns.flat()) expect(forms).toHaveProperty(id);
    }
  });
});
