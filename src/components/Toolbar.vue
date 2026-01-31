<script setup lang="ts">
import { FileUp, FileDown, Settings, Maximize2 } from 'lucide-vue-next'

async function handleOpen() {
  // TODO: Implement Tauri file open dialog
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.md,.markdown,text/markdown'
  input.onchange = async (e) => {
    const file = (e.target as HTMLInputElement).files?.[0]
    if (file) {
      const text = await file.text()
      localStorage.setItem('arya-content', text)
      window.location.reload()
    }
  }
  input.click()
}

function handleSave() {
  const content = localStorage.getItem('arya-content') || ''
  const blob = new Blob([content], { type: 'text/markdown' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'document.md'
  a.click()
  URL.revokeObjectURL(url)
}
</script>

<template>
  <header class="toolbar">
    <div class="toolbar-left">
      <span class="logo">Arya</span>
    </div>
    <div class="toolbar-center">
      <button class="toolbar-btn" @click="handleOpen" title="Open file">
        <FileUp :size="18" />
      </button>
      <button class="toolbar-btn" @click="handleSave" title="Save file">
        <FileDown :size="18" />
      </button>
    </div>
    <div class="toolbar-right">
      <button class="toolbar-btn" title="Settings">
        <Settings :size="18" />
      </button>
    </div>
  </header>
</template>

<style scoped>
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 48px;
  padding: 0 16px;
  background: var(--bg-primary);
  border-bottom: 1px solid var(--border);
  user-select: none;
  -webkit-app-region: drag;
}

.toolbar-left,
.toolbar-center,
.toolbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
  -webkit-app-region: no-drag;
}

.logo {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  letter-spacing: -0.5px;
}

.toolbar-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  transition: all var(--transition);
  cursor: pointer;
}

.toolbar-btn:hover {
  background: var(--bg-elevated);
  color: var(--text-primary);
}
</style>
