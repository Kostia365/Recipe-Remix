<template>
  <div class="amount-control">
    <button type="button" class="control-btn" :disabled="modelValue <= min" @click="decrease">
      -
    </button>
    <span class="amount-display"> {{ modelValue }} {{ unit }} </span>
    <button type="button" class="control-btn" @click="increase">+</button>
  </div>
</template>

<script>
export default {
  name: 'AmountControl',
// задал текущее значение в реальном времени для v-model
  props: {
    modelValue: {
      type: Number,
      required: true,
    },
    step: {
      type: Number,
      default: 1,
    },
    min: {
      type: Number,
      default: 0,
    },
    // еденица измерения
    unit: {
      type: String,
      default: '',
    },
  },
// обновление значения
  emits: ['update:modelValue'],

  methods: {
    increase: function () {
      this.$emit('update:modelValue', this.modelValue + this.step)
    },

    decrease: function () {
      var newValue = this.modelValue - this.step
      if (newValue >= this.min) {
        this.$emit('update:modelValue', newValue)
      }
    },
  },
}
</script>

<style scoped>
.amount-control {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.control-btn {
  width: 30px;
  height: 30px;
  border: 1px solid var(--border-color);
  background: var(--bg-darker);
  color: var(--text-primary);
  border-radius: 5px;
  cursor: pointer;
  font-size: 1.2em;
  transition: all 0.2s;
}

.control-btn:hover:not(:disabled) {
  background: var(--accent);
  color: var(--bg-dark);
  border-color: var(--accent);
}

.control-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.amount-display {
  min-width: 70px;
  text-align: center;
  font-weight: bold;
  color: var(--text-primary);
}
</style>
