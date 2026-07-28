const temperatures = [18,25,31,22]
console.log("현재온도 "+temperatures[0]+"도");
const  Do= temperatures.map(function(num) {
    return num * 2;
});
const Fi = temperatures.filter(num => num >= 25);
console.log(Do)
console.log(Fi)