<template>
  <div class="editor-page">
    <div class="toolbar">
      <el-button type="success" @click="save" :loading="saving">保存</el-button>
      <el-button @click="clear">清空</el-button>
    </div>
    <quill-editor v-model="content" ref="editor" :options="editorOptions" style="height:600px; background:#fff"></quill-editor>
  </div>
</template>

<script>
import { quillEditor } from 'vue-quill-editor'
import 'quill/dist/quill.core.css'
import 'quill/dist/quill.snow.css'
import { mapState } from 'vuex'
import * as resumeService from '../services/resumeService'

export default {
  components: { quillEditor },
  data() {
    return {
      content: '',
      saving: false,
      editorOptions: { placeholder: '请编辑简历内容...' }
    }
  },
  computed: {
    ...mapState('editor', ['currentId'])
  },
  async created() {
    const id = this.$route.params.id
    if (id) {
      this.$store.commit('editor/SET_CURRENT', id)
      const res = await resumeService.getResume(id)
      this.content = res.data.content || ''
      this.$store.commit('editor/SET_CONTENT', this.content)
    } else {
      this.$store.commit('editor/SET_CURRENT', null)
    }
    this.startAutoSave()
  },
  beforeDestroy() { clearInterval(this._autoSaveTimer) },
  methods: {
    async save() {
      this.saving = true
      try {
        if (this.currentId) {
          await resumeService.updateResume(this.currentId, { content: this.content })
        } else {
          const res = await resumeService.createResume ? await resumeService.createResume({ content: this.content }) : await resumeService.uploadResume(new FormData())
          // if create returns id, navigate to edit
          if (res && res.data && res.data.id) {
            this.$router.replace({ name: 'ResumeEdit', params: { id: res.data.id } })
            this.$store.commit('editor/SET_CURRENT', res.data.id)
          }
        }
        this.$message.success('保存成功')
        this.$store.commit('editor/MARK_SAVED')
      } catch (e) {
        this.$message.error('保存失败')
      } finally { this.saving = false }
    },
    clear() {
      this.$confirm('确认清空内容吗？', '提示').then(() => { this.content = ''; this.$store.commit('editor/SET_CONTENT', ''); }).catch(()=>{})
    },
    startAutoSave() {
      this._autoSaveTimer = setInterval(() => {
        if (this.$store.getters['editor/isDirty']) {
          this.save()
        }
      }, 180000)
    }
  },
  watch: {
    content(val) { this.$store.commit('editor/SET_CONTENT', val) }
  }
}
</script>

<style scoped>
.editor-page { padding:16px }
.toolbar { margin-bottom:8px }
</style>
