<script>

export default {
  data() {
    return {
      appName: 'Encore',
      newArtist: '',
      newCity: '',
      concerts: [],
      search: '',
      statusFilter: 'all',
      isLoading: false,
      error: null,
      artistError: ''
    }
  },

  computed: {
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
        this.concerts.forEach((concert) => {
          concert.status = value ? 'attended' : 'wishlist'
        })
      },
    },

  },

  watch: {
    concerts: {
      handler(concerts) {
        localStorage.setItem('encore', JSON.stringify(concerts))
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
        this.artistError = 'Artist is required'
        return
      }
      this.artistError = ''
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
      const saved = localStorage.getItem('encore')
      if (saved) {
        this.concerts = JSON.parse(saved)
        return
      }
      this.isLoading = true
      try {
        const response = await fetch('/concerts.json')
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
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
    <input v-model="newCity" placeholder="City" />
    <button type="submit">Add concert</button>
  </form>
<!--  v-if checks if artistError is truthy, empty text '' and null, are falsy  -->
  <p v-if="artistError" class="error">{{ artistError }}</p>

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

  <p v-if="isLoading" class="muted">Loading your concerts…</p>
  <p v-else-if="error" class="error">Couldn't load concerts: {{ error }}</p>
  <p v-else-if="concerts.length === 0" class="muted"> Your list is empty. Add your first concert above.</p>
  <p v-else-if="visibleConcerts.length === 0" class="muted">No concerts match your search.</p>
  <ul v-else class="concert-list">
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
