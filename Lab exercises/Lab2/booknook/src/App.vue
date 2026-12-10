<!--Booknook -->

<script>
export default {

  data() {
    return {
      appName: 'Biblioteka.MK',
      books: [
        { id: 1, title: 'Dune', author: 'Frank Herbert', status: 'read' },
        { id: 2, title: 'The Hobbit', author: 'J.R.R. Tolkien', status: 'reading' },
        { id:69, title: 'amongus', author: 'majkati', status: 'sus' }

      ],
      newTitle: '',
      newAuthor: '',
    }
  },

  methods: {

    fillDune(){
      this.newTitle = 'Dune'
      this.newAuthor = 'Dune authors'
    },

    addBook() {
      if(this.newTitle.trim().length > 0 && this.newAuthor.trim().length > 0) {
        this.books.push({
          id: Date.now(),
          title: this.newTitle,
          author: this.newAuthor,
          status: 'want',
        })
        // clears the title and author input fields
        this.newTitle = ''
        this.newAuthor = ''
      }else alert("Enter title and author!")
    },

    removeBook(id){
      this.books = this.books.filter(book => book.id !== id)
    },

    toggleRead(book){
      if(book.status === 'read') book.status = 'want'
      else book.status = 'read'
    }

  }
}
</script>

<template>
  <h1>{{ appName }}</h1>
  <p>You have {{ books.length }} books on your shelf.</p>

  <!--  <h1>{{books.map(b => b.title)}}</h1>-->
<!--  <ol>-->
<!--    <li v-for="book in books" :key="book.id">-->
<!--      {{ book.title }}-->
<!--    </li>-->
<!--  </ol>-->

  <h2>My books:</h2>

  <p v-if="books.length === 0">Your shelf is empty!</p>
  <ul v-else>
<!-- v-for is a loop, :key sets unique identity, :class add class read if book status is 'read' -->

    <li v-for="book in books" :key="book.id" :class="{read: book.status === 'read' }">
        <p>
          "{{book.title}}" written by {{book.author}}
          <button @click="toggleRead(book)" class="toggle-btn" >
            {{ book.status === 'read' ? 'Mark unread' : 'Mark read' }}
<!-- you can also do nested inline ifs {{ book.status === 'read' ? 'Mark want' : book.status === 'want' ? 'Mark read' : Mark want }} -->
          </button>
          <button @click="removeBook(book.id)" class="remove-btn">
            Remove
          </button>
        </p>
    </li>
  </ul>

<!--  v-model="varName" basically syncs input changes to script variable defined in script data -->
  <input v-model="newTitle" placeholder="Title" />
  <input v-model="newAuthor" placeholder="Author" />

<!--  <button @click="newTitle = 'Dune'">Fill in Dune</button>-->
  <button @click="newTitle = 'Dune'; newAuthor = 'sussy' ">Fill in Dune btn</button>
  <button @click="fillDune">Fill in Dune methods</button>

<!--  Basically prints out the inputed title & author-->
  <p>Preview: {{ newTitle }} by {{ newAuthor}}</p>
  <button @click="addBook">Add book</button>


</template>

<!--scoped is used so its only used in this file and not every component-->
<style scoped>
.read {
  text-decoration: line-through;
  color: gray;
}

button {
  margin-left: 10px;
}

.remove-btn{
  background-color: indianred;
}

.toggle-btn{
  background-color: cornflowerblue;
}

</style>