<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import Vditor from 'vditor'
import 'vditor/dist/index.css'
import Toolbar from '../components/Toolbar.vue'
import StatusBar from '../components/StatusBar.vue'
import { useEditorStore } from '../stores/editor'

const store = useEditorStore()
const vditorRef = ref<Vditor | null>(null)

onMounted(() => {
  vditorRef.value = new Vditor('vditor', {
    mode: 'sv',
    theme: 'dark',
    height: '100%',
    icon: 'material',
    toolbar: [
      'headings', 'bold', 'italic', 'strike', '|',
      'list', 'ordered-list', 'check', '|',
      'quote', 'code', 'inline-code', '|',
      'link', 'table', '|',
      'undo', 'redo', '|',
      'fullscreen', 'outline'
    ],
    counter: {
      enable: true,
      type: 'text'
    },
    outline: {
      enable: true,
      position: 'right'
    },
    preview: {
      delay: 100,
      theme: {
        current: 'dark'
      },
      hljs: {
        style: 'github-dark'
      }
    },
    cache: {
      enable: true,
      id: 'arya-editor'
    },
    input: (value: string) => {
      store.setContent(value)
    },
    after: () => {
      // Load saved content
      const saved = localStorage.getItem('arya-content') || getDefaultContent()
      vditorRef.value?.setValue(saved)
      store.setContent(saved)
    }
  })
})

onBeforeUnmount(() => {
  // Save content before unmount
  if (vditorRef.value) {
    localStorage.setItem('arya-content', vditorRef.value.getValue())
  }
  vditorRef.value?.destroy()
})

function getDefaultContent(): string {
  return `# Welcome to Arya

A beautiful Markdown editor built with **Vue 3** and **Tauri**.

## Features

- ✨ AI Chat style dark theme
- 📝 Full Markdown support
- 🎨 Syntax highlighting
- 📊 Mermaid diagrams
- 📐 Math equations (KaTeX)
- 🖼️ Image support

## Quick Start

Start typing your markdown here...

\`\`\`javascript
console.log('Hello, Arya!')
\`\`\`

> Enjoy writing!
`
}

// Expose for toolbar actions
defineExpose({
  getVditor: () => vditorRef.value
})
</script>

<template>
  <div class="editor-view">
    <Toolbar />
    <div class="editor-container">
      <div id="vditor" class="vditor-wrapper"></div>
    </div>
    <StatusBar />
  </div>
</template>

<style scoped>
.editor-view {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--bg-primary);
}

.editor-container {
  flex: 1;
  overflow: hidden;
  padding: 0 16px;
}

.vditor-wrapper {
  height: 100%;
  border-radius: var(--radius);
  overflow: hidden;
}

/* Override Vditor dark theme to match AI Chat style */
:deep(.vditor) {
  --panel-background-color: var(--bg-secondary) !important;
  --toolbar-background-color: var(--bg-tertiary) !important;
  --border-color: var(--border) !important;
  border: 1px solid var(--border) !important;
  border-radius: var(--radius) !important;
}

:deep(.vditor-toolbar) {
  background: var(--bg-tertiary) !important;
  border-bottom: 1px solid var(--border) !important;
  padding: 4px 8px !important;
}

:deep(.vditor-toolbar__item) {
  color: var(--text-secondary) !important;
}

:deep(.vditor-toolbar__item:hover) {
  background: var(--bg-elevated) !important;
  color: var(--text-primary) !important;
}

:deep(.vditor-content) {
  background: var(--bg-secondary) !important;
}

:deep(.vditor-sv) {
  background: var(--bg-secondary) !important;
}

:deep(.vditor-reset) {
  color: var(--text-primary) !important;
  font-family: var(--font-mono) !important;
}

:deep(.vditor-outline) {
  background: var(--bg-tertiary) !important;
  border-left: 1px solid var(--border) !important;
}

:deep(.vditor-counter) {
  background: transparent !important;
  color: var(--text-muted) !important;
  border-top: 1px solid var(--border) !important;
}
</style>
