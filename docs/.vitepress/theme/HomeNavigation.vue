<script setup lang="ts">
import { useData, withBase } from 'vitepress'

const { site, theme } = useData()

interface Category {
  label: string
  article: string
  link: string
  icon: string
  target?: '_self'
}

const categories: Record<string, Category> = {
  papers: {
    label: '学术论文', article: '11 月 AI 学术论文精选', link: '/monthly/2026-11-papers',
    icon: 'M6 2.5h8l5 5v14H6z M14 3v5h5 M9 12h7 M9 16h6'
  },
  projects: {
    label: '开源项目', article: '11 月 AI 开源项目精选', link: '/monthly/2026-11-open-source',
    icon: 'm7.5 6-6 6 6 6 M16.5 6l6 6-6 6'
  },
  guides: {
    label: '实用教程', article: '美区 Apple 账户注册指南', link: '/guides/us-apple-account',
    icon: 'M12 5Q8 1.8 2 3.6v15.5Q8 17 12 20q4-3 10-1V3.6Q16 1.8 12 5v15'
  },
  algorithms: {
    label: '算法手记', article: '什么是并查集？', link: '/algorithms/union-find/', target: '_self',
    icon: 'M12 2a2.7 2.7 0 1 0 0 5.4A2.7 2.7 0 0 0 12 2z M4 16a2.7 2.7 0 1 0 0 5.4A2.7 2.7 0 0 0 4 16z M20 16a2.7 2.7 0 1 0 0 5.4A2.7 2.7 0 0 0 20 16z M10.5 7 5.5 16 M13.5 7l5 9 M7 19h10'
  }
}

const sections = Object.values(categories)
const recent = [categories.algorithms, categories.papers, categories.projects, categories.guides]
</script>

<template>
  <main class="journal">
    <header class="intro">
      <div>
        <h1>{{ site.title }}</h1>
        <p>{{ site.description }}</p>
        <div class="actions">
          <a class="primary" :href="withBase(theme.latestDailyLink)">阅读 AI 简报</a>
          <a :href="withBase('/monthly/2026-11')">11 月大事件</a>
        </div>
      </div>
      <div class="brand-art" aria-hidden="true"><img :src="withBase('/favicon.svg')" alt="" /></div>
    </header>
    <nav class="section" aria-labelledby="home-categories">
      <h2 id="home-categories">栏目导航</h2>
      <div class="tiles">
        <a v-for="item in sections" :key="item.link" :href="withBase(item.link)" :target="item.target">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path :d="item.icon" /></svg>
          {{ item.label }}
        </a>
      </div>
    </nav>
    <section class="section" aria-labelledby="home-recent">
      <h2 id="home-recent">最近更新</h2>
      <ul>
        <li v-for="item in recent" :key="item.link">
          <a :href="withBase(item.link)" :target="item.target">{{ item.article }}<span class="chevron" aria-hidden="true" /></a>
        </li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
.journal { max-width: 1320px; width: 88%; margin: 0 auto; padding-bottom: 48px; color: var(--vp-c-text-1); }
.intro { display: flex; align-items: center; justify-content: space-between; padding: 72px 16px 60px; gap: 32px; }
h1 { width: fit-content; font-size: clamp(48px, 5.5vw, 78px); line-height: 1.14; font-weight: 750; letter-spacing: -.04em; background: var(--vp-home-hero-name-background); background-clip: text; color: transparent; }
.intro p { margin-top: 14px; font-size: clamp(18px, 2vw, 28px); line-height: 1.5; color: var(--vp-c-text-2); }
.actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 26px; }
.actions a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 22px; border-radius: 28px; background: var(--vp-c-default-soft); font-weight: 600; }
.actions a.primary { background: #008358; color: white; }
.actions a:hover { filter: brightness(.93); }
.brand-art { position: relative; isolation: isolate; margin-right: 8%; }
.brand-art::before { position: absolute; content: ''; inset: -20%; z-index: -1; background: var(--vp-home-hero-image-background-image); filter: blur(34px); }
.brand-art img { width: clamp(112px, 12vw, 170px); border-radius: 12%; }
.section { border-top: 1px solid var(--vp-c-divider); padding: 30px 0; }
h2 { font-size: clamp(23px, 2.4vw, 34px); line-height: 1.4; font-weight: 700; }
.tiles { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; margin-top: 18px; }
.tiles a { display: flex; align-items: center; gap: 14px; min-height: 80px; padding: 12px 24px; background: var(--vp-c-bg-soft); border-radius: 12px; font-size: 20px; font-weight: 600; }
.tiles svg { width: 30px; height: 30px; flex-shrink: 0; color: var(--vp-c-brand-1); }
.tiles a:hover { background: var(--vp-c-brand-soft); }
ul { list-style: none; margin: 12px 0 0; padding: 0; }
li a { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 54px; border-bottom: 1px solid var(--vp-c-divider); font-size: 18px; }
li a:hover { color: var(--vp-c-brand-1); }
.chevron { width: 9px; height: 9px; margin-right: 5px; transform: rotate(45deg); border-top: 1.5px solid var(--vp-c-text-2); border-right: 1.5px solid var(--vp-c-text-2); }
a:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
@media (max-width: 767px) {
  .journal { width: auto; margin-inline: 18px; padding-bottom: 16px; }
  .intro { padding: 30px 0 24px; }
  h1 { font-size: 40px; }
  .intro p { font-size: 16px; margin-top: 10px; }
  .actions { margin-top: 18px; gap: 10px; }
  .actions a { padding-inline: 18px; }
  .brand-art { display: none; }
  .section { padding: 20px 0; }
  .tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin-top: 14px; }
  .tiles a { min-height: 58px; padding: 10px 14px; gap: 10px; font-size: 16px; }
  .tiles svg { width: 24px; height: 24px; }
  li a { font-size: 16px; min-height: 52px; }
}
@media (min-width: 768px) and (max-width: 1023px) {
  .tiles a { padding-inline: 14px; gap: 8px; font-size: 16px; }
}
</style>
