// Date formatting utilities

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const formatDate = (date) => {
  const d = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dateToCheck = new Date(d);
  dateToCheck.setHours(0, 0, 0, 0);

  const isToday = dateToCheck.getTime() === today.getTime();

  return isToday
    ? `Today, ${MONTHS[d.getMonth()]} ${d.getDate()}`
    : `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
};

export const getDateKey = (date) => {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export const parseDateKey = (dateKey) => {
  const [year, month, day] = dateKey.split('-');
  return {
    year: parseInt(year),
    month: parseInt(month),
    day: parseInt(day),
    monthName: MONTHS[parseInt(month) - 1]
  };
};

export const isToday = (date) => {
  return getDateKey(date) === getDateKey(new Date());
};

export const getPreviousDay = (date) => {
  const prev = new Date(date);
  prev.setDate(prev.getDate() - 1);
  return prev;
};

export const getNextDay = (date) => {
  const next = new Date(date);
  next.setDate(next.getDate() + 1);
  return next;
};
