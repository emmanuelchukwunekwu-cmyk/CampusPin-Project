function getMonthName(month) {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  if (typeof month === "number" && Number.isInteger(month) && month >= 1 && month <= 12) {
    return months[month - 1];
  } else {
    return "Invalid Month";
  }
}

module.exports = getMonthName;

console.log(getMonthName(1));   // January
console.log(getMonthName(12));  // December
console.log(getMonthName(5));   // May
console.log(getMonthName(0));   // Invalid Month
console.log(getMonthName(13));  // Invalid Month