//! Start by creating the variables for the data recorded
//* Then work on the conversion of the temperature from Celsius to Fahrenheit (or viceversa)


//! Start the calculation of the total temperatures
//* Then apply the conversion to calculate the total in the other unit of measurement
//* Call the variables: tot_temperature_in_fahrenheit and tot_temperature_in_celsius

//! Start the calculation of the average temperatures
//* Call the variables: avg_temperature_in_fahrenheit and avg_temperature_in_celsius

//! Console.log the results for your own inspection if you'd like

//! After creating the four variables mentioned above, uncomment the following lines
//* This way you can export them to the test file, this is essential for the tests to work

//module.exports = {
    // tot_temperature_in_fahrenheit,
    // tot_temperature_in_celsius,
    // avg_temperature_in_fahrenheit,
    // avg_temperature_in_celsius
//};
const day1TempF = 32
const day2TempC = 25
const day3TempF = 70
const day4TempC = 18
const day5TempF = 80
const day6TempC = 15
const day7TempF = 72
const day8TempC = 28
const day9TempF = 68
const day10TempC = 20
const day11TempF = 75
const day12TempC = 23
const day13TempF = 82
const day14TempC = 30
const day15TempF = 65
const day16TempC = 22
const day17TempF = 77
const day18TempC = 26
const day19TempF = 78
const day20TempC = 24
const day21TempF = 73
const day22TempC = 21
const day23TempF = 79
const day24TempC = 27
const day25TempF = 71
const day26TempC = 19
const day27TempF = 74
const day28TempC = 17
const day29TempF = 76
const day30TempC = 29

function FahrenheitToCelcius(Fahrenheit) {
    return (Fahrenheit -32)*5/9
}
function CelsiusToFahrenheit(Celsius) {
    return (Celsius *9/5)+32
}
console.log(`Day 1: ${day1TempF}°F = ${FahrenheitToCelcius(day1TempF)}°C`);
console.log(`Day 2: ${day2TempC}°C = ${CelsiusToFahrenheit(day2TempC)}°F`);
console.log(`Day 3: ${day3TempF}°F = ${FahrenheitToCelcius(day3TempF)}°C`);
console.log(`Day 4: ${day4TempC}°C = ${CelsiusToFahrenheit(day4TempC)}°F`);
console.log(`Day 5: ${day5TempF}°F = ${FahrenheitToCelcius(day5TempF)}°C`);
console.log(`Day 6: ${day6TempC}°C = ${CelsiusToFahrenheit(day6TempC)}°F`);
console.log(`Day 7: ${day7TempF}°F = ${FahrenheitToCelcius(day7TempF)}°C`);
console.log(`Day 8: ${day8TempC}°C = ${CelsiusToFahrenheit(day8TempC)}°F`);
console.log(`Day 9: ${day9TempF}°F = ${FahrenheitToCelcius(day9TempF)}°C`);
console.log(`Day 10: ${day10TempC}°C = ${CelsiusToFahrenheit(day10TempC)}°F`);
console.log(`Day 11: ${day11TempF}°F = ${FahrenheitToCelcius(day11TempF)}°C`);
console.log(`Day 12: ${day12TempC}°C = ${CelsiusToFahrenheit(day12TempC)}°F`);
console.log(`Day 13: ${day13TempF}°F = ${FahrenheitToCelcius(day13TempF)}°C`);
console.log(`Day 14: ${day14TempC}°C = ${CelsiusToFahrenheit(day14TempC)}°F`);
console.log(`Day 15: ${day15TempF}°F = ${FahrenheitToCelcius(day15TempF)}°C`);
console.log(`Day 16: ${day16TempC}°C = ${CelsiusToFahrenheit(day16TempC)}°F`);
console.log(`Day 17: ${day17TempF}°F = ${FahrenheitToCelcius(day17TempF)}°C`);
console.log(`Day 18: ${day18TempC}°C = ${CelsiusToFahrenheit(day18TempC)}°F`);
console.log(`Day 19: ${day19TempF}°F = ${FahrenheitToCelcius(day19TempF)}°C`);
console.log(`Day 20: ${day20TempC}°C = ${CelsiusToFahrenheit(day20TempC)}°F`);
console.log(`Day 21: ${day21TempF}°F = ${FahrenheitToCelcius(day21TempF)}°C`);
console.log(`Day 22: ${day22TempC}°C = ${CelsiusToFahrenheit(day22TempC)}°F`);
console.log(`Day 23: ${day23TempF}°F = ${FahrenheitToCelcius(day23TempF)}°C`);
console.log(`Day 24: ${day24TempC}°C = ${CelsiusToFahrenheit(day24TempC)}°F`);
console.log(`Day 25: ${day25TempF}°F = ${FahrenheitToCelcius(day25TempF)}°C`);
console.log(`Day 26: ${day26TempC}°C = ${CelsiusToFahrenheit(day26TempC)}°F`);
console.log(`Day 27: ${day27TempF}°F = ${FahrenheitToCelcius(day27TempF)}°C`);
console.log(`Day 28: ${day28TempC}°C = ${CelsiusToFahrenheit(day28TempC)}°F`);
console.log(`Day 29: ${day29TempF}°F = ${FahrenheitToCelcius(day29TempF)}°C`);
console.log(`Day 30: ${day30TempC}°C = ${CelsiusToFahrenheit(day30TempC)}°F`);   

function calculateTotalTemperatureInFahrenheits(FahrenheitTemps) {
    let total = 0;
    for (let i = 0; i < FahrenheitTemps.length; i++) {
        total += FahrenheitTemps[i];
    }
    return total;   
    
}
console.log(`Total temperature in Fahrenheit: ${calculateTotalTemperatureInFahrenheits([day1TempF, day3TempF, day5TempF, day7TempF, day9TempF, day11TempF, day13TempF, day15TempF, day17TempF, day19TempF, day21TempF, day23TempF, day25TempF, day27TempF, day29TempF])}°F`);
function calculateTotalTemperatureInCelsius(CelsiusTemps) {
    let total = 0;
    for (let i = 0; i < CelsiusTemps.length; i++) {
        total += CelsiusTemps[i];
    }
    return total;   
}
console.log(`Total temperature in Celsius: ${calculateTotalTemperatureInCelsius([day2TempC, day4TempC, day6TempC, day8TempC, day10TempC, day12TempC, day14TempC, day16TempC, day18TempC, day20TempC, day22TempC, day24TempC, day26TempC, day28TempC, day30TempC])}°C`);
function average_temperature_in_fahrenheit(FahrenheitTemps) {
    let total = calculateTotalTemperatureInFahrenheits(FahrenheitTemps);
    return total / FahrenheitTemps.length;
}
console.log(`Average temperature in Fahrenheit: ${average_temperature_in_fahrenheit([day1TempF, day3TempF, day5TempF, day7TempF, day9TempF, day11TempF, day13TempF, day15TempF, day17TempF, day19TempF, day21TempF, day23TempF, day25TempF, day27TempF, day29TempF])}°F`);
function average_temperature_in_celsius(CelsiusTemps) {
    let total = calculateTotalTemperatureInCelsius(CelsiusTemps);
    return total / CelsiusTemps.length;
}
console.log(`Average temperature in Celsius: ${average_temperature_in_celsius([day2TempC, day4TempC, day6TempC, day8TempC, day10TempC, day12TempC, day14TempC, day16TempC, day18TempC, day20TempC, day22TempC, day24TempC, day26TempC, day28TempC, day30TempC])}°C`);
    