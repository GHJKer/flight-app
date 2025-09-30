import { format } from 'date-fns';

/**
 * Отформатировать дату
 * @param { String | String[] } date - Дата или промежуток дат
 * @returns { String } Отформатированная дата
 */
export const formatDate = (date: string | string[]): string => {
  if (Array.isArray(date)) {
    const [startDate, endDate] = date;

    const startDateStr = format(new Date(startDate), 'dd.MM.yyyy');
    const endDateStr = format(new Date(endDate), 'dd.MM.yyyy');

    return `c ${startDateStr} по ${endDateStr}`;
  }

  return date ? format(new Date(date), 'dd.MM.yyyy') : '';
};

/**
 * Отформатировать дату
 * @param { String | String[] } date - Дата или промежуток дат
 * @returns { String } Отформатированная дата
 */
export const formatDateToHours = (date: string | string[]): string => {
  if (Array.isArray(date)) {
    const [startDate, endDate] = date;

    const startDateStr = format(startDate, 'HH:mm');
    const endDateStr = format(endDate, 'HH:mm');

    return `c ${startDateStr} по ${endDateStr}`;
  }

  return date ? format(date, 'HH:mm') : '';
};
