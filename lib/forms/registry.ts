import type { FormConfig } from './types';
import type { SourceSettingsBy } from '@/store/settings';
import {
  groupIdsBySource,
  openSourceAttributes,
  openSourcesWithCategory,
  openSourcesWithIds,
} from './actions/sources';
import {
  goodsIdsFromLinks,
  goodsLinks,
  openGoodsEditor,
  openInConstructor,
  openToHide,
} from './actions/goods';
import { findInCategory, findMoved } from './actions/category';
import { splitColumn } from './actions/text';

const sourceSettingsLabels: Record<SourceSettingsBy, string> = {
  category: 'ID категорії',
  param: 'ID параметру',
  vendor: 'Виробник',
};

/** Every form in the app. Pages refer to them by key. */
export const forms = {
  openSourcesWithIds: {
    kind: 'action',
    title: 'Джерела з товарами',
    placeholder: 'Скопіюй з Excel два стовпчики: джерело і його товари',
    buttonTitle: 'Відкрити джерела з товарами',
    icon: 'open',
    tone: 'primary',
    action: openSourcesWithIds,
  },
  groupIdsBySource: {
    kind: 'action',
    title: 'Групування товарів за джерелами',
    placeholder: 'Скопіюй з Excel два стовпчики: ID і source',
    buttonTitle: 'Трансформувати',
    icon: 'transform',
    tone: 'secondary',
    action: groupIdsBySource,
  },
  openInConstructor: {
    kind: 'action',
    title: 'Товари в конструкторі умов',
    placeholder: 'Встав з Excel стовпчик з ID товарів',
    buttonTitle: 'До конструктора умов',
    icon: 'open',
    tone: 'primary',
    options: {
      defaultValue: 'all',
      values: [
        { value: 'all', label: 'Всі' },
        { value: 'active', label: 'Активні' },
      ],
    },
    action: openInConstructor,
  },
  openSourceAttributes: {
    kind: 'action',
    title: 'Атрибути джерел',
    placeholder: 'Встав з Excel стовпчик з source, наприклад: 31967',
    buttonTitle: 'Відкрити джерела',
    icon: 'open',
    tone: 'primary',
    action: openSourceAttributes,
  },
  sourceSettings: {
    kind: 'settings',
    title: 'Налаштування джерел',
    resettable: true,
    fields: [
      {
        kind: 'select',
        name: 'by',
        label: 'Фільтр',
        options: Object.entries(sourceSettingsLabels).map(([value, label]) => ({ value, label })),
      },
      {
        kind: 'text',
        name: 'value',
        label: 'Значення',
        placeholder: (v) => `Введи ${sourceSettingsLabels[v.by as SourceSettingsBy]}`,
      },
      {
        kind: 'text',
        name: 'paramValue',
        label: 'ID параметру',
        placeholder: () => 'Введи ID параметру',
        visible: (v) => v.by === 'category',
      },
    ],
    read: ({ source }) => ({ ...source }),
    write: (v) => ({
      source: {
        by: v.by as SourceSettingsBy,
        value: v.value,
        paramValue: v.by === 'category' ? v.paramValue : '',
      },
    }),
  },
  openSourcesWithCategory: {
    kind: 'action',
    title: 'Джерела з категорією',
    placeholder: 'Відкриває джерела із заданою категорією на вкладці «Всі товари». Встав джерела',
    buttonTitle: 'Відкрити джерела',
    icon: 'open',
    tone: 'primary',
    action: openSourcesWithCategory,
  },
  findMoved: {
    kind: 'action',
    title: 'Перенесені товари',
    placeholder: 'Знайти товари, перенесені з категорії. Встав стовпчик з ID товарів',
    buttonTitle: 'До конструктора умов',
    icon: 'open',
    tone: 'primary',
    action: findMoved,
  },
  openGoodsEditor: {
    kind: 'action',
    title: 'Редагування товарів',
    placeholder: 'Встав ID товарів',
    buttonTitle: 'Відкрити',
    icon: 'open',
    tone: 'primary',
    action: openGoodsEditor,
  },
  findInCategory: {
    kind: 'action',
    title: 'Товари в категорії',
    placeholder: 'Встав стовпчик з джерелами або з ID товарів',
    buttonTitle: 'До конструктора умов',
    icon: 'open',
    tone: 'primary',
    options: {
      defaultValue: 'id',
      values: [
        { value: 'source', label: 'Джерела' },
        { value: 'id', label: 'Товари' },
      ],
    },
    action: findInCategory,
  },
  categorySettings: {
    kind: 'settings',
    title: 'Налаштування категорії',
    fields: [
      {
        kind: 'text',
        name: 'categoryId',
        label: 'ID категорії',
        placeholder: () => 'Введи ID категорії',
      },
    ],
    read: ({ categoryId }) => ({ categoryId }),
    write: (v) => ({ categoryId: v.categoryId }),
  },
  goodsIdsFromLinks: {
    kind: 'action',
    title: 'ID товарів з посилань',
    placeholder: 'Встав посилання на товари, отримаєш їх ID',
    buttonTitle: 'Отримати ID товарів',
    icon: 'transform',
    tone: 'secondary',
    action: goodsIdsFromLinks,
  },
  splitColumn: {
    kind: 'action',
    title: 'Розбити на стовпчики',
    placeholder: 'Встав з Excel стовпчик з ID товарів',
    buttonTitle: 'Розбити на стовпчики',
    icon: 'split',
    tone: 'secondary',
    options: {
      defaultValue: '500',
      values: [
        { value: '50', label: '50' },
        { value: '100', label: '100' },
        { value: '150', label: '150' },
        { value: '500', label: '500' },
        { value: '10000', label: '10 000' },
      ],
    },
    action: splitColumn,
  },
  goodsLinks: {
    kind: 'action',
    title: 'Посилання на товари',
    placeholder: 'Встав ID товарів, отримаєш посилання на товари',
    buttonTitle: 'Отримати посилання',
    icon: 'link',
    tone: 'secondary',
    action: goodsLinks,
  },
  openToHide: {
    kind: 'action',
    title: 'Товари для приховання',
    placeholder: 'Відкриє товари в конструкторі умов по 150 шт. на сторінці. Встав з Excel стовпчик з ID товарів',
    buttonTitle: 'До конструктора умов',
    icon: 'open',
    tone: 'primary',
    action: openToHide,
  },
} satisfies Record<string, FormConfig>;

export type FormId = keyof typeof forms;

type PageLayout = { href: string; title: string; description: string; columns: [FormId[], FormId[]] };

/** Navigation order = order here. */
export const pages = {
  main: {
    href: '/',
    title: 'Основне',
    description: 'Джерела, атрибути та конструктор умов',
    columns: [
      ['openSourcesWithIds', 'groupIdsBySource', 'openInConstructor'],
      ['openSourceAttributes', 'sourceSettings', 'openSourcesWithCategory'],
    ],
  },
  checking: {
    href: '/checking',
    title: 'Перевірка',
    description: 'Перевірка товарів у категорії',
    columns: [
      ['findMoved', 'openGoodsEditor'],
      ['findInCategory', 'categorySettings'],
    ],
  },
  etc: {
    href: '/etc',
    title: 'Додаткові',
    description: 'Посилання, ID товарів і робота зі стовпчиками',
    columns: [
      ['goodsIdsFromLinks', 'splitColumn'],
      ['goodsLinks', 'openToHide'],
    ],
  },
  favorite: {
    href: '/favorite',
    title: 'Обране',
    description: 'Інструменти, якими користуєшся найчастіше',
    columns: [
      ['openSourcesWithIds', 'groupIdsBySource', 'openInConstructor'],
      ['goodsLinks', 'splitColumn'],
    ],
  },
} satisfies Record<string, PageLayout>;

export type PageId = keyof typeof pages;

export const externalLinks = [
  { href: 'https://admin-splitter.rozetka.company/lisa/#/request/list/new', title: 'Ліса' },
  { href: 'https://gomer.rozetka.company/gomerApp/#/krusty/bring', title: 'Красті' },
  { href: 'https://sf.rozetka.company/my-folders?field=ID&direction=DESC', title: 'Смартпапки' },
];
