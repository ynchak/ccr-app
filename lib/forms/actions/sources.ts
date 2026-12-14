import { chunk } from 'lodash';
import { ActionError, type Action } from '../types';
import { copyLines, openLinks, parseLines } from '../lines';
import { MAX_GOODS_IN_SOURCE } from '../limits';
import { GOMER, SOURCE_ITEMS } from '../urls';

/** Lines "source\tid1, id2, ..." → source pages filtered by goods ids, 50 ids per tab. */
export const openSourcesWithIds: Action = (input) =>
  openLinks(
    parseLines(input).flatMap((line) => {
      const [source, ids] = line.split('\t');
      if (ids === 'id') return []; // header row
      if (!ids) throw new ActionError(`Немає id товарів у рядку: ${line}`);
      return chunk(ids.split(', '), MAX_GOODS_IN_SOURCE).map(
        (part) => `${SOURCE_ITEMS}${source}?ItemSearch[id]=${part.join(',')}`
      );
    })
  );

/** Lines "id\tsource" → lines "source\tid1, id2, ..." grouped by source. */
export const groupIdsBySource: Action = (input) => {
  const groups = new Map<string, string[]>();
  for (const line of parseLines(input)) {
    const [id, source] = line.split('\t');
    groups.set(source, [...(groups.get(source) ?? []), id]);
  }
  return copyLines([...groups].map(([source, ids]) => `${source}\t${ids.join(', ')}`));
};

/** Source pages filtered by the category set in the source settings. */
export const openSourcesWithCategory: Action = (input, { settings }) => {
  const { by, value } = settings.source;
  if (!value || by !== 'category') {
    throw new ActionError('Спочатку збережи ID категорії в налаштуваннях вище ☝️');
  }
  return openLinks(parseLines(input).map((source) => `${SOURCE_ITEMS}${source}?rz_category_id=${value}`));
};

const attributeUrls = {
  param: (value: string) =>
    `${GOMER}/gomer/sellers/attributes/source/{source}?SyncSourceAttributeSearch[attribute_id_title]=${value}`,
  category: (value: string, paramValue: string) =>
    `${GOMER}/gomer/sellers/attributes/source/{source}?SyncSourceAttributeSearch[rz_category_id]=${value}&SyncSourceAttributeSearch[attribute_id_title]=${paramValue}`,
  vendor: (value: string) =>
    `${GOMER}/gomer/sellers/vendors/source/{source}?SyncSourceVendorSearch[producer_title]=${value}`,
};

/** Source attribute/vendor pages filtered by the source settings. */
export const openSourceAttributes: Action = (input, { settings }) => {
  const { by, value, paramValue } = settings.source;
  if (!value) throw new ActionError('Спочатку заповни налаштування нижче 👇');
  const template = attributeUrls[by](value, paramValue);
  return openLinks(parseLines(input).map((source) => template.replace('{source}', source)));
};
