import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useEditorStore = defineStore('editor', () => {
    const content = ref('')
    const fileName = ref('untitled.md')
    const filePath = ref<string | null>(null)
    const isModified = ref(false)

    const wordCount = computed(() => {
        return content.value.length
    })

    function setContent(value: string) {
        content.value = value
        isModified.value = true
    }

    function setFile(name: string, path: string | null) {
        fileName.value = name
        filePath.value = path
        isModified.value = false
    }

    function markSaved() {
        isModified.value = false
    }

    return {
        content,
        fileName,
        filePath,
        isModified,
        wordCount,
        setContent,
        setFile,
        markSaved
    }
})
