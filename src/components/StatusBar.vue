<script setup lang="ts">
import { computed } from 'vue'
import { useEditorStore } from '../stores/editor'

const store = useEditorStore()

const charCount = computed(() => store.wordCount)
const fileName = computed(() => store.fileName)
const isModified = computed(() => store.isModified)
</script>

<template>
  <footer class="status-bar">
    <div class="status-left">
      <span class="status-item">
        {{ fileName }}{{ isModified ? ' •' : '' }}
      </span>
    </div>
    <div class="status-right">
      <span class="status-item">{{ charCount }} chars</span>
      <span class="status-item">Markdown</span>
    </div>
  </footer>
</template>

<style scoped>
.status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 24px;
  padding: 0 16px;
  background: var(--bg-primary);
  border-top: 1px solid var(--border);
  font-size: 12px;
  color: var(--text-muted);
  user-select: none;
}

.status-left,
.status-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.status-item {
  font-family: var(--font-mono);
}
</style>
