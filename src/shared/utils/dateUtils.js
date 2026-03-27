export const TIME_SLOTS = Array.from({ length: 16 }, (_, i) => {
  const hour = 6 + i;
  return `${hour.toString().padStart(2, "0")}:00`;
});