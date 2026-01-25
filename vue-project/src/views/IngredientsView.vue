<template>
  <div class="ingredients-page">
    <h1 class="page-title">🥕 Ingredients</h1>

    <div v-if="draftCount > 0" class="draft-banner" @click="goToDraft">
      <span>📋 In draft: {{ draftCount }} ingredient(s)</span>
      <button type="button" class="btn btn-primary">Go to draft →</button>
    </div>

    <div class="cards-grid">
      <IngredientCard
        v-for="ingredient in ingredients"
        :key="ingredient.id"
        :ingredient="ingredient"
      />

      <AddCard text="Add ingredient" @click="openAddModal" />
    </div>

    <ModalDialog
      :visible="isModalOpen"
      title="New ingredient"
      max-width="400px"
      @close="closeModal"
    >
      <form @submit.prevent="addNewIngredient">
        <div class="form-group">
          <label class="form-label">Name:</label>
          <input
            v-model="newIngredient.name"
            type="text"
            class="form-input"
            placeholder="e.g. Potato"
            required
          />
        </div>

        <div class="form-group">
          <label class="form-label">Emoji (image):</label>
          <input v-model="newIngredient.image" type="text" class="form-input" placeholder="🥔" />
        </div>

        <div class="form-group">
          <label class="form-label">Product type:</label>
          <select v-model="newIngredient.type" class="form-select">
            <option value="piece">Piece (pcs)</option>
            <option value="liquid">Liquid (ml)</option>
            <option value="bulk">Bulk (g)</option>
          </select>
        </div>
      </form>

      <template #footer>
        <button type="button" class="btn btn-secondary" @click="closeModal">Cancel</button>
        <button
          type="button"
          class="btn btn-primary"
          :disabled="!isFormValid"
          @click="addNewIngredient"
        >
          Add
        </button>
      </template>
    </ModalDialog>
  </div>
</template>

<script>
import { mapState, mapActions } from 'pinia'
import { useIngredientsStore } from '@/stores/ingredients'
import { useDraftStore } from '@/stores/draft'
import IngredientCard from '@/components/IngredientCard.vue'
import AddCard from '@/components/AddCard.vue'
import ModalDialog from '@/components/ModalDialog.vue'

export default {
  name: 'IngredientsView',

  components: {
    IngredientCard,
    AddCard,
    ModalDialog,
  },

  data: function () {
    return {
      isModalOpen: false,
      newIngredient: {
        name: '',
        image: '',
        type: 'piece',
      },
    }
  },

  computed: {
    ...mapState(useIngredientsStore, { ingredients: 'allIngredients' }),
    ...mapState(useDraftStore, { draftCount: 'ingredientCount' }),

    isFormValid: function () {
      return this.newIngredient.name.trim() !== ''
    },
  },

  methods: {
    ...mapActions(useIngredientsStore, ['addIngredient']),

    openAddModal: function () {
      this.isModalOpen = true
    },

    closeModal: function () {
      this.isModalOpen = false
      this.resetForm()
    },

    resetForm: function () {
      this.newIngredient = {
        name: '',
        image: '',
        type: 'piece',
      }
    },

    addNewIngredient: function () {
      if (this.isFormValid) {
        this.addIngredient(
          this.newIngredient.name.trim(),
          this.newIngredient.type,
          this.newIngredient.image || '🍽️',
        )
        this.closeModal()
      }
    },

    goToDraft: function () {
      this.$router.push('/draft')
    },
  },
}
</script>

<style scoped>
.draft-banner {
  background: var(--bg-card);
  border: 2px solid var(--accent);
  color: var(--text-primary);
  padding: 15px 20px;
  border-radius: 10px;
  margin-bottom: 25px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  transition: transform 0.2s;
}

.draft-banner:hover {
  transform: scale(1.02);
  background: var(--bg-card-hover);
}
</style>
