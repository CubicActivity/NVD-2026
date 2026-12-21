<!--Recipes -->

<script>
export default {

  data() {
    return {
      appName: 'Recepti.MK',
      recipes: [],
      search: '',
      statusFilter: 'all',
      isLoading: false,
      error: null,
      newTitle: '',
      newAuthor: '',
    }
  },

  computed: {
    stats() {
      const count = (status) => this.recipes.filter((recipe) => recipe.status === status).length
      return {
        total: this.recipes.length,
        want: count('want'),
        reading: count('reading'),
        read: count('read'),
      }
    },
    visibleRecipes() {
      const query = this.search.trim().toLowerCase()
      return this.recipes
          .filter((recipe) => this.statusFilter === 'all' || recipe.status === this.statusFilter)
          .filter((recipe) =>
              recipe.title.toLowerCase().includes(query) ||
              recipe.author.toLowerCase().includes(query))
          .sort((a, b) => a.title.localeCompare(b.title))
    },
    allRead: {
      get() {
        return this.recipes.length > 0 && this.recipes.every((recipe) => recipe.status === 'read')
      },
      set(value) {
        this.recipes.forEach((recipe) => { recipe.status = value ? 'read' : 'want' })
      },
    },
  },

  watch: {
    recipes: {
      handler(recipes) {
        localStorage.setItem('recipes', JSON.stringify(recipes))
      },
      deep: true,
    },
  },

  created() {
    this.loadRecipes()
  },

  methods: {
    async loadRecipes() {
      const saved = localStorage.getItem('recipes')
      if (saved) {
        this.recipes = JSON.parse(saved)
        return
      }
      this.isLoading = true
      try {
        const response = await fetch('/recipes.json')
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        this.recipes = await response.json()
      } catch (err) {
        this.error = err.message
      } finally {
        this.isLoading = false
      }
    },

    fillAjvar(){
      this.newTitle = 'Ajvar'
      this.newAuthor = 'Mama'
    },

    addRecipe() {
      if(this.newTitle.trim().length > 0 && this.newAuthor.trim().length > 0) {
        this.recipes.push({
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

    removeRecipe(id){
      this.recipes = this.recipes.filter(recipe => recipe.id !== id)
    },

    toggleRead(recipe){
      if(recipe.status === 'read') recipe.status = 'want'
      else recipe.status = 'read'
    }

  }
}
</script>

<template>
  <h1>{{ appName }}</h1>
  <p class="muted">
    {{ stats.read }} of {{ stats.total }} cooked · {{ stats.reading }} cooking now · {{ stats.want }} to cook
  </p>

  <div class="filters">
    <input v-model="search" type="search" placeholder="Search title or author" />
    <select v-model="statusFilter">
      <option value="all">All recipes</option>
      <option value="want">Want to cook</option>
      <option value="reading">Cooking</option>
      <option value="read">Cooked</option>
    </select>
    <label><input v-model="allRead" type="checkbox" /> Mark all as cooked</label>
  </div>

  <!--  <h1>{{recipes.map(b => b.title)}}</h1>-->
  <!--  <ol>-->
  <!--    <li v-for="recipe in recipes" :key="recipe.id">-->
  <!--      {{ recipe.title }}-->
  <!--    </li>-->
  <!--  </ol>-->

  <h2>My recipes:</h2>

  <p v-if="isLoading" class="muted">Loading your recipes…</p>
  <p v-else-if="error" class="error">Couldn't load recipes: {{ error }}</p>
  <p v-else-if="recipes.length === 0" class="muted">You have no recipes yet.</p>
  <p v-else-if="visibleRecipes.length === 0" class="muted">No recipes match your search.</p>
  <ul v-else>
    <!-- v-for is a loop, :key sets unique identity, :class add class read if recipe status is 'read' -->

    <li v-for="recipe in visibleRecipes" :key="recipe.id" :class="{read: recipe.status === 'read' }">
      <p>
        "{{recipe.title}}" by {{recipe.author}}
        <select v-model="recipe.status">
          <option value="want">To cook</option>
          <option value="reading">Cooking</option>
          <option value="read">Cooked</option>
        </select>
        <button @click="toggleRead(recipe)" class="toggle-btn" >
          {{ recipe.status === 'read' ? 'Mark not cooked' : 'Mark cooked' }}
          <!-- you can also do nested inline ifs {{ recipe.status === 'read' ? 'Mark want' : recipe.status === 'want' ? 'Mark read' : Mark want }} -->
        </button>
        <button @click="removeRecipe(recipe.id)" class="remove-btn">
          Remove
        </button>
      </p>
    </li>
  </ul>

  <!--  v-model="varName" basically syncs input changes to script variable defined in script data -->
  <input v-model="newTitle" placeholder="Title" />
  <input v-model="newAuthor" placeholder="Author" />

  <!--  <button @click="newTitle = 'Ajvar'">Fill in Ajvar</button>-->
  <button @click="newTitle = 'Ajvar'; newAuthor = 'Mama' ">Fill in Ajvar btn</button>
  <button @click="fillAjvar">Fill in Ajvar methods</button>

  <!--  Basically prints out the inputed title & author-->
  <p>Preview: {{ newTitle }} by {{ newAuthor}}</p>
  <button @click="addRecipe">Add recipe</button>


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