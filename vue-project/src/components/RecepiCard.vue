<template>
  <div class="rc-card">
    <img :src="recipe.image || '/placeholder.jpg'" alt="" class="rc-card__img" />
    <div>
      <h3 class="rc-card__title">{{ recipe.title }}</h3>
      <div class="rc-card__meta">{{ recipe.duration }} • {{ recipe.servings }} порц.</div>
    </div>
    <div class="row" style="margin-top:auto; justify-content:space-between">
      <button class="btn btn-ghost" @click="$emit('open', recipe.id)">Открыть</button>
      <button class="btn btn-primary" @click="$emit('add-to-list', recipe.id)">В список</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RecipeCard',
  props: {
    recipe: { type: Object, required: true }
  }
}
</script>

<style ></style>
