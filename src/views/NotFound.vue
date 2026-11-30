<script setup>
import { useRouter } from 'vue-router'
import EmptyState from '../components/EmptyState.vue'

const router = useRouter()
</script>

<template>
  <div class="page">
    <div class="page-head">
      <div>
        <div class="eyebrow">404</div>
        <h1 class="page-title">页面不存在</h1>
        <div class="head-stats"><span>地址可能拼错，或内容已经下线</span></div>
      </div>
    </div>
    <div class="card card-pad">
      <EmptyState icon="alert" title="这条路径没有内容" text="可以回总览，或从书库、知识点、练习中心重新进入。">
        <div class="row" style="justify-content: center; flex-wrap: wrap">
          <button class="btn btn-primary btn-sm" @click="router.push('/')">回总览</button>
          <button class="btn btn-ghost btn-sm" @click="router.push('/library')">去书库</button>
          <button class="btn btn-text btn-sm" @click="router.push('/practice')">去练习</button>
        </div>
      </EmptyState>
    </div>
  </div>
</template>
