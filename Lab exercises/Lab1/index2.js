/*

Книжарница

Дадена е низа од книги, каде секоја книга се состои од:

    title – низа од знаци (string) што го претставува насловот.
    genre – низа од знаци (string) што го претставува жанрот (Fantasy, Crime, Romance…).
    price – број што ја претставува цената.

Да се напишат следниве функции:

    getTotalValue(books) – ја враќа вкупната цена на сите книги.
    groupByGenre(books) – ги групира и враќа насловите на книгите според жанрот.
    getBooksInPriceRange(books, min, max) – ги враќа книгите со цена во внесените граници (вклучувајќи ги и границите), сортирани во растечки редослед според цената. За секоја книга се враќаат само title и price.

Пример

Влез:

const books = [
  { title: "The Hobbit", genre: "Fantasy", price: 850 },
  { title: "Harry Potter", genre: "Fantasy", price: 1200 },
  { title: "Murder on the Orient Express", genre: "Crime", price: 600 },
  { title: "The Big Sleep", genre: "Crime", price: 450 },
  { title: "Pride and Prejudice", genre: "Romance", price: 700 }
];

console.log("Total value:", getTotalValue(books));
console.log("Books grouped by genre:", groupByGenre(books));
console.log("Books in price range 600-1000:", getBooksInPriceRange(books, 600, 1000));

Излез:

Total value: 3800
Books grouped by genre: {
  Fantasy: [ 'The Hobbit', 'Harry Potter' ],
  Crime: [ 'Murder on the Orient Express', 'The Big Sleep' ],
  Romance: [ 'Pride and Prejudice' ]
}
Books in price range 600-1000: [
  { title: 'Murder on the Orient Express', price: 600 },
  { title: 'Pride and Prejudice', price: 700 },
  { title: 'The Hobbit', price: 850 }
]
 */

function getTotalValue(books){
//books is a list of objects
let sum = 0

for(let i=0; i < books.length; i++){
    sum+=books[i].price;
}
return sum
}

function groupByGenre(books){

    //ги групира и враќа насловите на книгите според жанрот
    //make an object that for each genre has a list of books (and just get the title)
    genres = {}
    for(let i=0; i<books.length;i++){
    if(genres[books[i].genre] === undefined) genres[books[i].genre] = []
    genres[books[i].genre].push(books[i].title);
    }

return genres
}

function getBooksInPriceRange(books, lowerPrice, higherPrice){
let inRange = [];
for(let i=0; i<books.length ;i++){
    if(books[i].price >= lowerPrice && books[i].price <= higherPrice){
    let titlePriceBook = {title: "", price: 0}

    //console.log(books[i].title + "is in queue")
    titlePriceBook.title = books[i].title
    //console.log("Problem with [title] not defined")

    titlePriceBook.price = books[i].price
    inRange.push(titlePriceBook);
    }
}

return inRange.sort((a,b) => a.price-b.price);
}


const books = [
  { title: "The Hobbit", genre: "Fantasy", price: 850 },
  { title: "Harry Potter", genre: "Fantasy", price: 1200 },
  { title: "Murder on the Orient Express", genre: "Crime", price: 600 },
  { title: "The Big Sleep", genre: "Crime", price: 450 },
  { title: "Pride and Prejudice", genre: "Romance", price: 700 }
];

console.log("Total value:", getTotalValue(books));
console.log("Books grouped by genre:", groupByGenre(books));
console.log("Books in price range 600-1000:", getBooksInPriceRange(books, 600, 1000));
