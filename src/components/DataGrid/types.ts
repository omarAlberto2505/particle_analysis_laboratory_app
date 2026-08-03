import type { ReactNode } from "react";
import type { Key, Selection, SortDescriptor } from "react-aria-components";

export type DataGridRow = Record<string, unknown>;

export type DataGridAlign = "start" | "center" | "end";

export type DataGridColumnStaticSize = number | `${number}` | `${number}%`;
export type DataGridColumnSize = DataGridColumnStaticSize | `${number}fr`;

export type DataGridColumn<T extends DataGridRow> = {
  key: keyof T & string;
  header?: ReactNode;
  isRowHeader?: boolean;
  allowsSorting?: boolean;
  width?: DataGridColumnSize;
  defaultWidth?: DataGridColumnSize;
  minWidth?: DataGridColumnStaticSize;
  maxWidth?: DataGridColumnStaticSize;
  align?: DataGridAlign;
  renderCell?: (row: T, rowIndex: number) => ReactNode;
  getTextValue?: (row: T) => string;

  className?: string;
};

export type DataGridRowAction<T extends DataGridRow> = {
  key: string;
  label: ReactNode;
  icon?: ReactNode;

  variant?: "default" | "danger";
  onAction: (row: T, rowIndex: number) => void;

  isDisabled?: (row: T) => boolean;

  isHidden?: (row: T) => boolean;
};

export type DataGridProps<T extends DataGridRow> = {
  data: readonly T[] | undefined;
  columns: DataGridColumn<T>[];

  "aria-label"?: string;

  getRowId?: (row: T, index: number) => Key;

  isLoading?: boolean;

  loadingContent?: ReactNode;

  emptyContent?: ReactNode;

  selectionMode?: "none" | "single" | "multiple";
  selectionBehavior?: "toggle" | "replace";
  selectedKeys?: Selection;
  defaultSelectedKeys?: Selection;
  onSelectionChange?: (keys: Selection) => void;

  disabledKeys?: Iterable<Key>;

  sortDescriptor?: SortDescriptor;
  onSortChange?: (descriptor: SortDescriptor) => void;

  onRowAction?: (key: Key, row: T) => void;
  rowActions?: DataGridRowAction<T>[];
  renderRowActions?: (row: T, rowIndex: number) => ReactNode;

  rowActionsLabel?: string;

  showRowActionsHeader?: boolean;

  onLoadMore?: () => void;

  isLoadingMore?: boolean;

  variant?: "primary" | "secondary";

  isResizable?: boolean;

  className?: string;
};
