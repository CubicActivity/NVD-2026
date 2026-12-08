/*
Декомпресија на текст

Напиши функција simpleDecompression која прима еден параметар text – низа од знаци (string) која се состои од букви, при што по секоја буква може да следува број.

Функцијата треба да го „декомпресира“ текстот според следниот алгоритам:

    Ако текстот е празен, врати празна низа од знаци ("").
    Ако текстот не е празен, тогаш:
        Подели го на делови, каде секој дел се состои од една буква и бројот што следува по неа (ако постои).
        Замени го секој дел со буквата повторена онолку пати колку што покажува бројот. Ако по буквата нема број, остави ја буквата еднаш.
        Спој ги сите нови поднизи и врати го резултатот.

Напомена: Бројот може да има повеќе од една цифра, а малите и големите букви се различни знаци.
Примери

    simpleDecompression("a3b2c2") треба да врати "aaabbcc"
    simpleDecompression("a") треба да врати "a" (бидејќи по буквата нема број)
    simpleDecompression("a3b2cd4e") треба да врати "aaabbcdddde"

Тест-примери

console.log(simpleDecompression("a3b2c2")); // "aaabbcc"
console.log(simpleDecompression("a")); // "a"
console.log(simpleDecompression("a3b2cd4e")); // "aaabbcdddde"
console.log(simpleDecompression("")); // ""
console.log(simpleDecompression("abc")); // "abc"
console.log(simpleDecompression("x12")); // "xxxxxxxxxxxx"
console.log(simpleDecompression("A2a2")); // "AAaa"
*/

function simpleDecompression(text){
// text is a string of letters & numbers

if(text.trim()=== "") return ""

let result = ""

let char = ""
let num =""
for(let i=0; i<text.length; i++){

if(!isNaN(text[i]) && isNaN(text[i+1])){ // ako e broj dodaj go prethodniot char tolku pati vo result (exception i sledniot e broj... ako sledniot ne e broj dodaj go)
    num+=text[i];
    for(let j=0;j<num;j++) { //dur e pomal od brojot
        result += char;
    }
    num=""
    char=""
}
else if(!isNaN(text[i])){ //broj i sledniot isto e broj, togashs samo brojot go dodavame
    num+=text[i]
}

else if(isNaN(text[i+1]) ) result+=text[i] // ako ne e broj, i ako naredniot postoj i ne e broj dodaj eden char
else char = text[i]
// else if(text[i+1] === undefined) result+=text[i]
}

return result
}

console.log(simpleDecompression("a3b2c2")); // "aaabbcc"
console.log(simpleDecompression("a")); // "a"
console.log(simpleDecompression("a3b2cd4e")); // "aaabbcdddde"
console.log(simpleDecompression("")); // ""
console.log(simpleDecompression("abc")); // "abc"
console.log(simpleDecompression("x12")); // "xxxxxxxxxxxx"
console.log(simpleDecompression("A2a2")); // "AAaa"