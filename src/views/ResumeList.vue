<template>
  <div class="page-resume-list">
    <div class="header">
      <el-button type="primary" @click="goNew">新增简历</el-button>
      <el-button type="danger" @click="refresh">刷新</el-button>
    </div>
    <div class="list">
      <el-row :gutter="20">
        <el-col :span="6" v-for="item in items" :key="item.id">
          <el-card>
            <div>{{ item.name }}</div>
            <div>{{ item.createdAt }}</div>
            <div style="text-align:right">
              <el-button size="mini" @click="edit(item)">编辑</el-button>
              <el-button size="mini" type="danger" @click="del(item)">删除</el-button>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
    <div style="text-align:center; margin-top:16px">
      <el-pagination :current-page="page" :page-size="pageSize" :total="total" @current-change="onPageChange"></el-pagination>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
import * as resumeService from '../services/resumeService'
export default {
  computed: {
    ...mapState('resumes', ['items','total','page','pageSize'])
  },
  created() {
    this.$store.dispatch('resumes/fetchList')
  },
  methods: {
    goNew() { this.$router.push({ name: 'ResumeNew' }) },
    refresh() { this.$store.dispatch('resumes/fetchList') },
    edit(item) { this.$router.push({ name: 'ResumeEdit', params: { id: item.id } }) },
    del(item) {
      this.$confirm('确认删除该简历吗？', '提示', { type: 'warning' }).then(async () => {
        try {
          await resumeService.deleteResume(item.id)
          this.$message.success('删除成功')
          this.refresh()
        } catch (e) {
          this.$message.error('删除失败')
        }
      }).catch(() => {})
    },
    onPageChange(page) { this.$store.commit('resumes/SET_PAGE', page); this.refresh() }
  }
}
</script>

<style scoped>
.header { display:flex; gap:8px; margin-bottom:16px }
.list { min-height:400px }
</style>
