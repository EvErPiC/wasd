/* console.log(213)
// let chislo = 10
// console.log(chislo);
// chislo = 20
// console.log(chislo);



// function fun1(a,b,c,d) {
//     console.log(a);
//     console.log(b);
//     console.log(c);
//     console.log(d);

//     return a+b
//     console.log("что-то");

// }

// console.log( fun1(12, 12, 34));


/**
function sayHi() {
   alert ('Привет') 
}

const btnHi = document.getElementById("btnHi")
btnHi.addEventListener('click',sayHi) 


function relHi() {
    alert('Приветики')
}

const square = document.getElementById("square")
square.addEventListener('click',relHi)

function polHi() {
    alert('Пока')
}

const spoti = document.getElementById("spoti")
spoti.addEventListener('click',polHi)

function notHi(){
    alert('досвидания')
}

const spaci = document.getElementById("spaci")
spaci.addEventListener('click',notHi)
**/


/** 
const inp = document.getElementById('inp')
const btn = document.getElementById('btn')
const vyv = document.getElementById('vyv')
console.log(inp);

function fun1() {
    vyv.textContent = inp.value
    /** 
    console.log(inp.value);
    

    inp.value = 'мама'
}

btn.addEventListener('click', fun1)
**/

/** 
let a = true
let b = false

if (a) {
    console.log('Истина');

} else{
    console.log('Ложь');
}
*/

const inp1 = document.getElementById('inp1')
const inp2 = document.getElementById('inp2')
const btn = document.getElementById('btn')
const vyv = document.getElementById('vyv')


function fun1() {
    let a = inp1.value
    let b = inp2.value
    if (!isNaN(a) && !isNaN(b)) {
        vyv.textContent = Number(a) + Number(b)
    } else {
        vyv.textContent = 'Ошибка: введены не цифры'
    }

    
}
btn.addEventListener('click', fun1)

