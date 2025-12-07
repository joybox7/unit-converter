/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const inputEl = document.getElementById("number");
const buttonEl = document.getElementById("convert-btn");
const lengthEl = document.getElementById("length-el");
const volumEl = document.getElementById("volume-el");
const massEl = document.getElementById("mass-el");

const METERS_TO_FEET = 3.281;
const LITERS_TO_GALLONS = 0.264;
const KILOS_TO_POUNDS = 2.204;

const  lengthresultEl = document.getElementById("length-result")
const  volumeresultEl = document.getElementById("volume-result")
const  massresultEl = document.getElementById("mass-result")



buttonEl.addEventListener("click" , function(){
    const value = Number(inputEl.value)
    if (!value && value !==0){
        return console.log("enter number")
    }

    const meterstofeet = value*METERS_TO_FEET;
    const feetomeeter = value/METERS_TO_FEET;
    const litertogallon = value*LITERS_TO_GALLONS;
    const gallontoliter = value/LITERS_TO_GALLONS;
    const kilostopound = value*KILOS_TO_POUNDS;
    const poundtokilo = value/KILOS_TO_POUNDS;


    lengthresultEl.textContent = `${value} meters = ${meterstofeet.toFixed(2)} feet | ${value} feet = ${feetomeeter.toFixed(2)} meters`;
    volumeresultEl.textContent = `${value} liters = ${litertogallon.toFixed(2)} gallon | ${value} gallon = ${gallontoliter.toFixed(2)} liter`;
    massresultEl.textContent = `${value} kilos = ${kilostopound.toFixed(2)} pound | ${value} pound = ${poundtokilo.toFixed(2)} kilo`;





})