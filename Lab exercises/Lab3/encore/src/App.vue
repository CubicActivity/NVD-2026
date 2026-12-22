<!--
Преземете го Encore-start.zip, отпакувајте го, па во папката пуштете npm install и npm run dev. Тоа е Encore апликацијата, листа на концерти што сакате да ги видите. Апликацијата веќе може да додава концерт, да го означи како присуствуван, да го отстрани и да прикаже порака кога листата е празна. Надградете ја така што концертите ќе се вчитуваат од JSON фајл и ќе остануваат зачувани во прелистувачот, а листата ќе може да се пребарува и филтрира. Апликацијата ги користи истите идеи како апликацијата од часовите (BookNook, 2. недела), но содржи концерти. Кога ќе завршите, Encore треба да може да:

    прикаже статистика во заглавието, на пример „1 of 6 attended · 2 booked · 3 on wishlist“, која сама се ажурира кога ќе се смени статусот на некој концерт
    пребарува концерти по изведувач или град, преку поле за пребарување
    филтрира концерти по статус: сите, wishlist, booked или attended
    ги прикаже концертите подредени по изведувач, без да ја менува оригиналната листа
    ги означи сите концерти како присуствувани преку едно поле за штиклирање „Mark all as attended“; кога ќе се одштиклира, сите се враќаат на 'wishlist'
    ја зачува листата во localStorage по секоја промена, така што концертите остануваат и по reload на страницата
    при првото отворање ги вчита почетните концерти од public/concerts.json
    прикаже соодветна порака кога концертите се вчитуваат, кога вчитувањето не успеало, кога листата е празна и кога ниеден концерт не одговара на пребарувањето

Користете го Options API (export default { data(), computed, watch, created(), methods }), како на часовите. Статистиката, филтрираната листа и „Mark all as attended“ треба да бидат computed својства. Зачувувањето во localStorage треба да биде watcher, а вчитувањето асинхрон метод што се повикува од created(). Потребни ви се истите алатки како на часовите:

    Node.js 22.18 или понова верзија. Проверете со node -v во терминал.
    npm 10 или понова верзија, која доаѓа со Node.js. Проверете со npm -v.
    VS Code со екстензијата Vue (Official).

Податоци

Концертите се објекти со истите четири полиња:
Поле 	Тип 	Правило
id 	string 	Новите концерти добиваат id по случајна вредност.
artist 	string 	Задолжително. По ова поле се пребарува и подредува.
city 	string 	Ако полето е празно, користете 'Unknown city'. И по ова поле се пребарува.
status 	string 	Една од 'wishlist', 'booked' или 'attended'. Новите концерти започнуваат со 'wishlist'.

Во data() почнете со празна листа concerts: [] и додадете ги полињата search: '', statusFilter: 'all', isLoading: false и error: null. Зачувувајте ги концертите во localStorage под клучот 'encore'.

Креирајте го фајлот public/concerts.json со овие шест концерти:
id 	artist 	city 	status
coldplay 	Coldplay 	London 	attended
arctic-monkeys 	Arctic Monkeys 	Berlin 	booked
radiohead 	Radiohead 	Paris 	wishlist
billie-eilish 	Billie Eilish 	Vienna 	booked
dua-lipa 	Dua Lipa 	Belgrade 	wishlist
massive-attack 	Massive Attack 	Bristol 	wishlist

Можете да ги замените со ваши концерти, сè додека имате најмалку шест и секој статус се појавува барем еднаш.

За да проверите дали почетните концерти се вчитуваат, избришете го клучот encore од DevTools → Application → Local storage и освежете ја страницата.

Прикачете едно од следниве:

    линк до Git репозиториум со вашата работа комитирана и означена со тагот lab-3, или
    .zip од папката encore без node_modules (се создава повторно со npm install).

-->

<script>
import c from "../public/concerts.json";

export default {
  data() {
    return {
      appName: 'Encore',
      newArtist: '',
      newCity: '',
      concerts: c,
      search: '',
      statusFilter: 'all',
      isLoading: false
    }
  },

  computed: {
    error() {
      //
        if(this.isLoading === true){
          return "Loading concerts"
        }
        else if(this.concerts == null){
          return "Loading concerts failed."
        }
        // else{
        //   return this.newArtist ? '' : 'Artist is required'
        // }


    },



    stats() {
      const count = (status) => this.concerts.filter((concert) => concert.status === status).length
      return {
        total: this.concerts.length,
        want: count('wishlist'),
        reading: count('booked'),
        read: count('attended'),
      }
    },

    visibleConcerts() {
      const query = this.search.trim().toLowerCase()
      return this.concerts
          .filter((concert) => this.statusFilter === 'all' || concert.status === this.statusFilter)
          .filter(
              (concert) =>
                  concert.artist.toLowerCase().includes(query) ||
                  concert.city.toLowerCase().includes(query),
          )
          .sort((a, b) => a.artist.localeCompare(b.artist))
    },

    allAttended: {
      get() {
        return this.concerts.length > 0 && this.concerts.every((concert) => concert.status ===
            'attended')
      },
      set(value) {
        this.concerts.forEach((book) => {
          book.status = value ? 'attended' : 'wishlist'
        })
      },
    },

  },

  watch: {
    concerts: {
      handler(concerts) {
        localStorage.setItem('booknook', JSON.stringify(concerts))
      },
      deep: true,
    },
  },

  created() {
    this.loadConcerts()
  },

  methods: {

    addConcert() {
      const artist = this.newArtist.trim()
      if (!artist){
        this.error();
        return
      }
      this.concerts.push({
        id: crypto.randomUUID(),
        artist,
        city: this.newCity.trim() || 'Unknown city',
        status: 'wishlist',
      })
      this.newArtist = ''
      this.newCity = ''
    },

    toggleAttended(concert) {
      concert.status = concert.status === 'wishlist' ? 'booked' : concert.status === 'booked' ? 'attended' : "wishlist"
    },

    removeConcert(id) {
      this.concerts = this.concerts.filter((concert) => concert.id !== id)
    },

    async loadConcerts() {
      const saved = localStorage.getItem('booknook')
      if (saved) {
        this.concerts = JSON.parse(saved)
        return
      }
      this.isLoading = true
      try {
        const response = await fetch('/concerts.json')
        if (!response.ok) throw new Error(`HTTP $
{response.status}`)
        this.concerts = await response.json()
      } catch (err) {
        this.error = err.message
      } finally {
        this.isLoading = false
      }
    },

  },
}
</script>

<template>
  <header>
    <h1>{{ appName }}</h1>
<!--    <p class="muted">You have {{ concerts.length }} concerts on your list.</p>-->
    <p class="muted">
      Concerts: {{ stats.read }} of {{ stats.total }} attended · {{ stats.reading }} booked
      ·
      {{ stats.want }} on wishlist
    </p>
  </header>



  <form class="add-form" @submit.prevent="addConcert">
    <input v-model="newArtist" placeholder="Artist" />
    <span style="color:red">{{error}}</span>
    <input v-model="newCity" placeholder="City" />
    <button type="submit">Add concert</button>
  </form>

  <div class="filters">
    <input v-model="search" type="search" placeholder="Search artist or city"/>
    <select v-model="statusFilter">
      <option value="all">All concerts</option>
      <option value="wishlist">On wishlist</option>
      <option value="booked">Booked</option>
      <option value="attended">Attended</option>
    </select>
    <label><input v-model="allAttended" type="checkbox" /> Mark all as Attended</label>
  </div>



  <p v-show="newArtist" class="muted">Press Enter to add “{{ newArtist }}”</p>

<!--  <p v-if="concerts.length === 0" class="muted">Your list is empty. Add your first concert above.</p>-->
<!--  <ul v-else class="concert-list">-->
  <p v-if="isLoading" class="muted">Loading your concerts…</p>
  <p v-else-if="error" class="error">Couldn't load concerts: {{ error }}</p>
  <p v-else-if="concerts.length === 0" class="muted">
    Your shelf is empty. Add your first book above.
  </p>
  <p v-else-if="visibleConcerts.length === 0" class="muted">No books match your
    search.</p>
  <ul v-else class="book-list">
    <li v-for="concert in visibleConcerts" :key="concert.id" :class="{ attended: concert.status === 'attended' }">
      <div>
        <strong>{{ concert.artist }}</strong>
        <span class="muted"> · {{ concert.city }}</span>
        <span class="status">{{ concert.status }}</span>
      </div>
      <div class="actions">
        <button @click="toggleAttended(concert)">
          {{ concert.status === 'wishlist' ? 'Mark booked' : concert.status === 'booked' ? 'Mark attended' : "Mark wishlist" }}
        </button>
        <button @click="removeConcert(concert.id)">Remove</button>
      </div>
    </li>
  </ul>
</template>

<style scoped>
.add-form {
  display: flex;
  gap: 0.5rem;
  margin-top: 1.5rem;
}

.add-form input {
  flex: 1;
}

.concert-list {
  list-style: none;
  padding: 0;
}

.concert-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--line);
}

.actions {
  display: flex;
  gap: 0.5rem;
}

.status {
  margin-left: 0.5rem;
  padding: 0.1rem 0.5rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  font-size: 0.85rem;
}

.attended strong {
  text-decoration: line-through;
  color: var(--muted);
}
</style>
