result = (a !== null && a !== undefined) ? a : b;
let user;
console.log(user ?? "Anonymous");
let user = "John";
console.log(user ?? "Anonymous");
let firstName = null;
let lastName = null;
let nickName = "Supercoder";
console.log(firstName ?? lastName ?? nickName ?? "Anonymous");
let firstNamee = null;
let lastNamee = null;
let nickNamee = "Supercoder";
console.log(firstName || lastName || nickName || "Anonymous");
let height = 0;
console.log(height || 100); // 100
console.log(height ?? 100);
let heighte = null;
let width = null;
let area = (heighte ?? 100) * (width ?? 50)
console.log(area);
let areaee = height ?? 100 * width ?? 50;
let areaee = height ?? (100 * width) ?? 50;
let x = (1 && 2) ?? 3;
console.log(x);
height = height ?? 100;
let i = 0;
while (i < 3) {
    console.log( i );
    i++;
}
let ie = 3;
while (ie) {
    console.log( i );
    ie--;
}
let iee = 3;
while (iee) alert(iee--);
do {
} while (condition);
let ia = 0;
do {
    console.log( ia );
    ia++;
} while (ia < 3);
for (let iaa = 0; i < 3; iaa++) {
    console.log(iaa);
}
let iww = 0
if (iww < 3) { console.log(iww); iww++ }
if (iww < 3) { console.log(iww); iww++ }
if (iww < 3) { console.log(iww); iww++ }
let i = 0;
for (iqq = 0; iqq < 3; iqq++) {
    console.log(iqq);
}
alert(iqq);
let iq = 0;
for (; iq < 3; iq++) {
    console.log( iq );
}
let ic = 0;
for (; ic < 3;) {
    console.log( ic++ );
}
let sum = 0;

while (true) {
    let value = +prompt("Enter a number", '');
    if (!value) break; // (*)
    sum += value;
}
console.log( 'Sum: ' + sum );
for (let iv = 0; iv < 10; iv++) {
    if (iv % 2 == 0) continue;
    console.log(i)
}
for (let ix = 0; ix < 10; ix++) {
    if (ix % 2) {
        console.log( ix );
    }
}
let ib = 5
if (ib > 5) {
    alert(ib);
} else {
    continue;
}
(ib > 5) ? console.log(ib) : continue;
for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
        let input = prompt(`Value at coords (${i},${j})`, '');
    }
}
console.log('Done!');
outer: for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
        let input = prompt(`Value at coords (${i},${j})`, '');
        if (!input) break outer; // (*)
    }
}
console.log('Done!');