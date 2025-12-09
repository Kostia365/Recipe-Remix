<template>
  <div class="ingredient-row">
    <input class="input" v-model="local.name" @input="update" placeholder="Ингредиент" />
    <input class="input" v-model="local.qty" @input="update" style="width:100px" />
    <select v-model="local.unit" @change="update" class="input" style="width:100px">
      <option>шт</option><option>г</option><option>мл</option><option>ст.л.</option>
    </select>
    <button class="btn btn-ghost" @click="$emit('remove')">✕</button>
  </div>
</template>

<script>
export default {
  name: 'IngredientRow',
  props: { value: { type: Object, required: true } },
  data() { return { local: { ...this.value } } },
  methods: {
    update() { this.$emit('update:value', { ...this.local }) }
  },
  watch: {
    value(newV){ this.local = { ...newV } }
  }
}
</script>
