<template>
  <div class="add-card" @click="handleClick">
    <div class="plus">+</div>
    <p class="text">{{ text }}</p>
  </div>
</template>

<script>
export default {
  name: 'AddCard',

  props: {
    text: {
      type: String,
      default: 'Add',
    },
  },

  emits: ['click'],

  methods: {
    handleClick: function () {
      this.$emit('click')
    },
  },
}
</script>

<style scoped>
.add-card {
  background: transparent;
  border: 2px dashed var(--border-color);
  border-radius: 10px;
  padding: 20px;
  text-align: center;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 180px;
  transition:
    border-color 0.2s,
    background 0.2s;
}

.add-card:hover {
  border-color: var(--accent);
  background: var(--bg-card);
}

.plus {
  font-size: 3em;
  color: var(--text-muted);
  margin-bottom: 10px;
  transition: color 0.2s;
}

.add-card:hover .plus {
  color: var(--accent);
}

.text {
  color: var(--text-muted);
  font-size: 0.9em;
  transition: color 0.2s;
}

.add-card:hover .text {
  color: var(--accent);
}
</style>
