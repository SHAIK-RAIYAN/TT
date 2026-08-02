function howManyWeeks(days, months) {
  const totalDays = days + months * 30;
  const weeks = totalDays / 7;

  return weeks;
}

howManyWeeks(7, 2);
