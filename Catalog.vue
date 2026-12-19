<script setup>
import { ref, computed } from "vue";
import { ArrowUpRight, GitFork } from "lucide-vue-next";
import repos from "./repos.json";
import catalog from "./catalog.json";
const props = defineProps({ lang: String, all: String });
const copy = computed(() => catalog[props.lang]);
const ui = computed(() => copy.value.ui);
const search = ref(""),
  kind = ref(0),
  topic = ref(4);
const count = repos.filter((r) => r.parent).length;
const results = computed(() =>
  repos.filter((r) => {
    const keywords = [
      r.name,
      r.parent,
      r.language,
      r.license,
      copy.value.summary[r.name],
      ui.value[r.topic],
    ]
      .join(" ")
      .toLowerCase();
    return (
      (!kind.value || kind.value === (r.parent ? 2 : 1)) &&
      (topic.value === 4 || topic.value === r.topic) &&
      keywords.includes(search.value.trim().toLowerCase())
    );
  }),
);
</script>
<template>
  <section id="repositories" class="wrap">
    <div class="row">
      <h2>
        {{ ui[0] }} <sup>{{ results.length }} / {{ repos.length }}</sup>
      </h2>
      <a href="https://github.com/spacelibres?tab=repositories" target="_blank"
        >GitHub ↗</a
      >
    </div>
    <p>{{ ui[14] }}</p>
    <div class="tools">
      <input
        type="search"
        :placeholder="ui[1]"
        :aria-label="ui[1]"
        v-model="search"
      />
      <select v-model="topic" :aria-label="ui[4]">
        <option v-for="i in [4, 5, 6, 7, 8, 9]" :value="i">{{ ui[i] }}</option>
      </select>
      <div class="filters">
        <button
          v-for="(name, i) in [
            all,
            ui[2] + ' · ' + (repos.length - count),
            ui[3] + ' · ' + count,
          ]"
          :aria-pressed="kind === i"
          @click="kind = i"
        >
          {{ name }}
        </button>
      </div>
    </div>
    <p>{{ ui[13] }}</p>
    <div class="list">
      <article v-for="r in results" :key="r.name">
        <a
          class="repo"
          dir="ltr"
          :href="'https://github.com/spacelibres/' + r.name"
          target="_blank"
          >{{ r.name }} <ArrowUpRight :size="16"
        /></a>
        <div>{{ copy.summary[r.name] }}</div>
        <div class="meta">
          {{ ui[r.topic] }} ·
          <bdi>{{
            r.license && r.license !== "NOASSERTION" ? r.license : ui[10]
          }}</bdi>
        </div>
        <a
          v-if="r.parent"
          class="fork"
          dir="ltr"
          target="_blank"
          :href="'https://github.com/' + r.parent"
          ><GitFork :size="14" /> {{ r.parent }}</a
        >
      </article>
    </div>
    <p v-if="!results.length" role="status">{{ ui[11] }}</p>
  </section>
</template>
<style scoped>
section {
  border-top: 1px solid var(--line);
  padding: 48px 0;
}
p {
  margin: 16px 0;
}
.tools {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
input,
select {
  position: static;
  opacity: 1;
  width: auto;
  max-width: 100%;
  min-width: 0;
  font: inherit;
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 9px;
  color: var(--ink);
  background: var(--card);
}
input {
  flex: 1 1 260px;
}
.list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 40px;
}
article {
  border-top: 1px solid var(--line);
  padding: 22px 0;
  overflow-wrap: anywhere;
  line-height: 1.6;
}
a {
  color: var(--primaryOnLight);
}
a:hover {
  text-decoration: underline;
}
.repo {
  font-size: 19px;
  font-weight: bold;
}
.meta,
.fork {
  font-size: 14px;
  margin-top: 6px;
}
.meta {
  color: color-mix(in srgb, var(--ink) 72%, var(--muted));
}
@media (max-width: 800px) {
  .list {
    grid-template-columns: 1fr;
  }
  select {
    width: 100%;
  }
}
</style>
