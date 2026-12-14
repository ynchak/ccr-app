import { chunk } from 'lodash';
import { ActionError, type Action } from '../types';
import { copyLines, openLinks, parseLines } from '../lines';
import { MAX_GOODS_IN_CONSTRUCT, MAX_GOODS_TO_HIDE } from '../limits';
import { GOMER, SMART_FOLDER } from '../urls';

const goodsFilter = (ids: string[]) =>
  `${SMART_FOLDER}?searchParams[0][field]=goods_id&searchParams[0][condition]=%3D&searchParams[0][value]=${ids.join('+')}`;

const onlyActive =
  '&searchParams[1][field]=upload_status&searchParams[1][condition]=equal-value&searchParams[1][value]=2';

const paging = (size: number) => `&pageCondition=all&page=0&pageSize=50&size=${size}`;

/** Goods ids → condition builder, 2000 per tab; option "active" adds the upload status filter. */
export const openInConstructor: Action = (input, { option }) =>
  openLinks(
    chunk(parseLines(input), MAX_GOODS_IN_CONSTRUCT).map(
      (part) =>
        `${goodsFilter(part)}${option === 'active' ? onlyActive : ''}${paging(MAX_GOODS_IN_CONSTRUCT)}`
    )
  );

/** Goods ids → condition builder, 150 per tab (for hiding goods). */
export const openToHide: Action = (input) =>
  openLinks(
    chunk(parseLines(input), MAX_GOODS_TO_HIDE).map(
      (part) => `${goodsFilter(part)}${paging(MAX_GOODS_TO_HIDE)}`
    )
  );

/** One goods edit page per id. */
export const openGoodsEditor: Action = (input) =>
  openLinks(parseLines(input).map((id) => `${GOMER}/goods/item/update?id=${id}`));

/** Goods ids → rozetka.com.ua product links (copied). */
export const goodsLinks: Action = (input) =>
  copyLines(parseLines(input).map((id) => `https://rozetka.com.ua/ua/${id}/p${id}/`));

/** Product links → goods ids (copied). */
export const goodsIdsFromLinks: Action = (input) =>
  copyLines(
    parseLines(input).map((line) => {
      const match = /p(\d+)\//.exec(line);
      if (!match) throw new ActionError(`Не знайшов id товару в посиланні: ${line}`);
      return match[1];
    })
  );
