import { Pipe, PipeTransform } from '@angular/core';

export type DateStyle = 'long' | 'short' | 'time' | 'relative';

const LONG = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
const SHORT = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit' });
const TIME = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' });
const DAY_MS = 24 * 60 * 60 * 1000;

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

/**
 * Datas em português: "4 de dezembro de 2026", "04/12", "14:30" ou
 * relativa ("hoje às 14:30", "ontem às 9:05", "há 3 dias", depois a data).
 */
export function formatDate(iso: string | undefined, style: DateStyle, now = new Date()): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  switch (style) {
    case 'long':
      return LONG.format(date);
    case 'short':
      return SHORT.format(date);
    case 'time':
      return TIME.format(date);
    case 'relative': {
      const days = Math.round((startOfDay(now) - startOfDay(date)) / DAY_MS);
      if (days <= 0) return `hoje às ${TIME.format(date)}`;
      if (days === 1) return `ontem às ${TIME.format(date)}`;
      if (days < 7) return `há ${days} dias`;
      return LONG.format(date);
    }
  }
}

/** Uso: {{ data | dataBr: 'relative' }} */
@Pipe({ name: 'dataBr' })
export class DateFormatPipe implements PipeTransform {
  transform(iso: string | undefined | null, style: DateStyle = 'long'): string {
    return formatDate(iso ?? undefined, style);
  }
}
