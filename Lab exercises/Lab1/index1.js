/*
Сендвичи со ист леб

Напишете функција hasSameBread која прима две низи од стрингови. Секоја низа го претставува составот на еден сендвич, при што лебот секогаш се наоѓа на почетокот и на крајот од низата.

Функцијата треба да спореди дали двата сендвича се направени од ист тип на леб и да врати:

    true ако првите елементи на двете низи се исти и последните елементи на двете низи се исти
    false во сите други случаи

Напомена: Споредувањето ги разликува малите и големите букви, а состојките меѓу лебовите не влијаат на резултатот.
Примери

hasSameBread(
  ["white bread", "lettuce", "white bread"],
  ["white bread", "tomato", "white bread"]
) ➞ true

hasSameBread(
  ["brown bread", "chicken", "brown bread"],
  ["white bread", "chicken", "white bread"]
) ➞ false

Тест-примери

console.log(hasSameBread(["white bread", "lettuce", "white bread"], ["white bread", "tomato", "white bread"])); // true
console.log(hasSameBread(["brown bread", "chicken", "brown bread"], ["white bread", "chicken", "white bread"])); // false
console.log(hasSameBread(["toast", "cheese", "toast"], ["toast", "ham", "cheese", "tomato", "toast"])); // true
console.log(hasSameBread(["white bread", "ham", "brown bread"], ["white bread", "cheese", "brown bread"])); // true
console.log(hasSameBread(["white bread", "ham", "brown bread"], ["brown bread", "ham", "white bread"])); // false
console.log(hasSameBread(["white bread", "ham", "white bread"], ["white bread", "ham", "brown bread"])); // false
console.log(hasSameBread(["rye", "egg", "rye"], ["Rye", "egg", "Rye"])); // false
*/

function hasSameBread(sandwichStringArr1, sandwichStringArr2){
    return sandwichStringArr1[0] === sandwichStringArr2[0] && sandwichStringArr1[sandwichStringArr1.length - 1] === sandwichStringArr2[sandwichStringArr2.length - 1];
}

console.log(hasSameBread(["white bread", "lettuce", "white bread"], ["white bread", "tomato", "white bread"])); // true
console.log(hasSameBread(["brown bread", "chicken", "brown bread"], ["white bread", "chicken", "white bread"])); // false
console.log(hasSameBread(["toast", "cheese", "toast"], ["toast", "ham", "cheese", "tomato", "toast"])); // true
console.log(hasSameBread(["white bread", "ham", "brown bread"], ["white bread", "cheese", "brown bread"])); // true
console.log(hasSameBread(["white bread", "ham", "brown bread"], ["brown bread", "ham", "white bread"])); // false
console.log(hasSameBread(["white bread", "ham", "white bread"], ["white bread", "ham", "brown bread"])); // false
console.log(hasSameBread(["rye", "egg", "rye"], ["Rye", "egg", "Rye"])); // false