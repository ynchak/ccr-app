import { chunk } from 'lodash';
import { ActionError, type Action, type ActionContext } from '../types';
import { openLinks, parseLines } from '../lines';
import { MAX_GOODS_IN_CONSTRUCT } from '../limits';
import { SMART_FOLDER } from '../urls';

// Params kept byte-for-byte as in the old app.
const field = (n: number, name: string, condition: string, value: string) =>
  `searchParams%5Bid%3D${n}%5D%5Bfield%5D=${name}&searchParams%5Bid%3D${n}%5D%5Bcondition%5D=${condition}&searchParams%5Bid%3D${n}%5D%5Bvalue%5D=${value}`;

const requireCategory = ({ settings }: ActionContext) => {
  if (!settings.categoryId) throw new ActionError('Спочатку збережи ID категорії в налаштуваннях 👇');
  return settings.categoryId;
};

/** Goods ids or source ids → goods of them that ARE in the saved category. */
export const findInCategory: Action = (input, ctx) => {
  const categoryId = requireCategory(ctx);
  const by = ctx.option === 'source' ? 'sync_source_id' : 'goods_id';
  return openLinks(
    chunk(parseLines(input), MAX_GOODS_IN_CONSTRUCT).map(
      (part) =>
        `${SMART_FOLDER}?${field(1, by, '%3D', part.join(' '))}&${field(2, 'category', '%3D', categoryId)}&pageCondition=all&page=0&pageSize=50&size=500`
    )
  );
};

/** Goods ids → goods of them that are NOT in the saved category (moved out). */
export const findMoved: Action = (input, ctx) => {
  const categoryId = requireCategory(ctx);
  return openLinks(
    chunk(parseLines(input), MAX_GOODS_IN_CONSTRUCT).map(
      (part) =>
        `${SMART_FOLDER}?searchParams[id%3D1][field]=goods_id&searchParams[id%3D1][condition]=%3D&searchParams[id%3D1][value]=${part.join(' ')}` +
        `&searchParams[id%3D2][field]=category&searchParams[id%3D2][condition]=%21%3D&searchParams[id%3D2][value]=${categoryId}` +
        '&pageCondition=all&page=0&pageSize=50&size=2000'
    )
  );
};
