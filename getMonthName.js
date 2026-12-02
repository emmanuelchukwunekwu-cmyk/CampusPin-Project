function getMonthName(month){
    const months =["January", "Feburary", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    if (Number.isInteger(month) && month >= 1 && month <= 12){
        return months [month - 1];
    }else{
        return "Invalid input input from (1-12)"
    }
}
module.export = getMonthName;


console.log(getMonthName(2));
console.log(getMonthName(12));
console.log(getMonthName(1));
console.log(getMonthName(23));
console.log(getMonthName("n"));