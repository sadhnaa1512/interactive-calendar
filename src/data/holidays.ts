export type Holiday = {
  date: string; // MM-DD format
  name: string;
};

export const usHolidays: Holiday[] = [
  { date: "01-01", name: "New Year's Day" },
  { date: "01-20", name: "Martin Luther King Jr. Day" },
  { date: "02-14", name: "Valentine's Day" },
  { date: "02-17", name: "Presidents' Day" },
  { date: "03-17", name: "St. Patrick's Day" },
  { date: "04-20", name: "Easter Sunday" },
  { date: "05-26", name: "Memorial Day" },
  { date: "06-19", name: "Juneteenth" },
  { date: "07-04", name: "Independence Day" },
  { date: "09-01", name: "Labor Day" },
  { date: "10-13", name: "Columbus Day" },
  { date: "10-31", name: "Halloween" },
  { date: "11-11", name: "Veterans Day" },
  { date: "11-27", name: "Thanksgiving" },
  { date: "12-25", name: "Christmas Day" },
  { date: "12-31", name: "New Year's Eve" },
];

export function getHolidayForDate(date: Date): Holiday | undefined {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const key = `${month}-${day}`;
  return usHolidays.find((h) => h.date === key);
}
