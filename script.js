// 1. variable Scope: global, block, function
// 2. Execution Context: memory creation & execution phase
// 3. Lexical scope vs dynamic scope
// 4. Closure definition and how variables are preserved
// 5. Use cases: private counters, encapsulation


// function scope
function abcd() {
    var a = 10;
}

// global scope
var a = 10;

// block scope
{
    var a = 10;
}


// 2. Execution Context: memory creation & execution phase

// js sbse pahle jaise hi apka function dekhta hai sbse pahle js bnata hai execution context, ye ek process hai jo ki do different phases me chlta hai, memory phase and dusre ka naam hai execution phase. exectuion context apne ap me ek hypothetical senario hai.


// 3. Lexical scope vs dynamic scope

// in js----use Lexical scoping----it says that ap kaha pr physcially available ho ye pui tarah se depend krta hai ki ap ky access kr paoge

function abcd() {
    var a = 10;
    function defg() {
        console.log(a)  // ye jo a variable hai to wo lexcially abcd ke pure function me kahi bhi use ho skta hai
    }
}

// 4. Closure definition

// closure hote hai functions jo ki kisi parent function ke andar ho or andar wala function return ho raha ho, and returning function use kare, parent function ka koi variable.

// /ye sch hai fnc ke khtm hone pr apka fnc and uske variables khtm ho jate hai, per jb bhi closure bnta hai to apka fnc or uske variables ka ek backlink(copy fnc) ban jata hai or fnc khtm ho jane pr bhi uski copy se fnc or uske variables ko use kr skte ho

function abcd() {
    let a = 12;
    return function () {
        console.timeLog(a);
    }
}
abcd();

// private counters

function countForMe(){
    let c = 0;
    return function(){
        c++
        console.log(c);
    }
}
let fun = countForMe();
fun()

// encapsulation
// Data aur us par kaam karne wale methods ko ek jagah rakhna aur unnecessary cheezon ko bahar se hide karna.

// Jab tum ATM se paise nikalte ho:

// Tum Withdraw button dabate ho.
// Tum PIN enter karte ho.
// ATM andar kya calculations kar raha hai, bank se kaise baat kar raha hai, balance kaise check kar raha hai — ye sab tumhe nahi dikhta.

// Tum sirf ek interface use karte ho.

// Yaad rakhne ki trick-------->

// Abstraction = Sirf zaroori cheezein dikhana.
// Encapsulation = Data + Methods ko ek saath rakhna aur data ko protect/hide karna.

function clickLimiter(){
    let click = 0 ;
    return function(){
        click++;
        if(click <= 5){
            console.log(`${click} : Hello`)
        }
        else{
            console.error("Time Limit Exceeded ! Please Try Again...")
        }
    }
}
let fnc = clickLimiter();
fnc();
fnc();
fnc();
fnc();
fnc();
fnc();