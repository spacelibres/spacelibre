<script setup>
import { computed, ref, watchEffect } from "vue";
import {
  ArrowUpRight,
  ArrowRight,
  Globe2,
  ChevronDown,
  Github,
  Satellite,
  Orbit,
  RadioTower,
  Earth,
  Sun,
  Compass,
  Palette,
  Menu,
  X,
} from "lucide-vue-next";
import OrbitArt from "./OrbitArt.vue";
import tokens from "./palette-tokens.json";
import mark from "./horizontal.svg?raw";
import favicon from "./icon.svg?raw";
const theme = ref(Number(localStorage.palette) || 0);
const colors = computed(() => tokens[theme.value].colors);
function themed(svg) {
  return (
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      svg
        .replaceAll("#E00400", colors.value.planetOnLight)
        .replaceAll("#006CE0", colors.value.primaryOnLight)
        .replaceAll("#122A44", colors.value.ink),
    )
  );
}
watchEffect(() => {
  localStorage.palette = theme.value;
  for (const [key, value] of Object.entries(colors.value))
    document.documentElement.style.setProperty("--" + key, value);
  document.querySelector("link[rel=icon]").href = themed(favicon);
});
import locales from "./locales";
const lang = ref(
  localStorage.locale in locales
    ? localStorage.locale
    : navigator.languages.map((x) => x.split("-")[0]).find((x) => locales[x]) ||
        "en",
);
const t = computed(() => locales[lang.value].split("|"));
watchEffect(() => {
  document.documentElement.lang = localStorage.locale = lang.value;
  document.documentElement.dir = lang.value === "ar" ? "rtl" : "ltr";
  document.title = "spacelibre · " + t.value[5];
});
const git = "https://github.com/spacelibres";
const projects = [
  ["LEOPNT", "www.leopnt.net", 1, Satellite],
  ["STKCraft", "www.stkcraft.com", 2, Orbit],
  ["LeoSOP", "www.leosop.com", 1, RadioTower],
  ["God’s Eye", "godseye.spacelibre.cn", 2, Earth],
  ["Solar System", "solarsystem.spacelibre.cn", 2, Sun],
  ["GeoCalc", "geocalc.stkcraft.com", 3, Compass],
  ["spacelibre VI", "vi.spacelibre.cn", 3, Palette],
];
const filter = ref(0),
  menu = ref(false),
  active = ref(0);
window.addEventListener("hashchange", () =>
  window.dispatchEvent(new Event("scroll")),
);
const ids = ["home", "projects", "about", "join"];
window.addEventListener("scroll", () => {
  active.value =
    innerHeight + scrollY >= document.documentElement.scrollHeight - 2 &&
    location.hash === "#join"
      ? 3
      : ids.findLastIndex(
          (id) =>
            document.getElementById(id).getBoundingClientRect().top <= 120,
        );
});
</script>
<template>
  <header>
    <div class="wrap bar">
      <a href="#home"><img :src="themed(mark)" alt="spacelibre" /></a>
      <nav :class="{ open: menu }">
        <a
          v-for="(id, i) in ids"
          :href="'#' + id"
          :class="{ active: active === i }"
          @click="menu = false"
          >{{ t[i + 1] }}</a
        >
      </nav>
      <label
        ><Globe2 :size="18" />{{ t[0] }}<ChevronDown :size="15" /><select
          aria-label="Language"
          v-model="lang"
        >
          <option v-for="(value, key) in locales" :value="key">
            {{ value.split("|")[0] }}
          </option>
        </select></label
      >
      <a class="github" :href="git" target="_blank"
        ><Github :size="18" />GitHub<ArrowUpRight :size="15"
      /></a>
      <button
        class="menu"
        @click="menu = !menu"
        :aria-label="t[1]"
        :aria-expanded="menu"
      >
        <component :is="menu ? X : Menu" />
      </button>
    </div>
  </header>
  <main id="home">
    <section class="hero">
      <OrbitArt />
      <div class="wrap stage">
        <div class="copy">
          <strong><i />{{ t[5] }}</strong>
          <h1>
            {{ t[6] }}<span>{{ t[7] }}</span>
          </h1>
          <p>{{ t[8] }}</p>
          <div class="actions">
            <a class="primary" href="#projects"
              >{{ t[9] }}<ArrowRight :size="19" /></a
            ><a :href="git" target="_blank"
              ><Github :size="20" />GitHub<ArrowUpRight :size="16"
            /></a>
          </div>
          <div class="swatches">
            <button
              v-for="(option, i) in tokens"
              :title="option.name"
              :aria-label="option.name"
              :aria-pressed="theme === i"
              @click="theme = i"
              :style="{ '--swatch': option.colors.primary }"
            ></button>
          </div>
        </div>
      </div>
    </section>
    <section class="wrap" id="projects">
      <div class="row">
        <h2>{{ t[10] }} <sup>07</sup></h2>
        <div class="filters">
          <button
            v-for="(name, i) in t.slice(11, 15)"
            @click="filter = i"
            :aria-pressed="filter === i"
          >
            {{ name }}
          </button>
        </div>
      </div>
      <div class="grid">
        <template v-for="([name, url, type, icon], i) in projects"
          ><a
            v-if="!filter || type === filter"
            :href="'https://' + url"
            target="_blank"
            ><div class="cover" :class="'art' + i">
              <b>0{{ i + 1 }}</b
              ><ArrowUpRight class="out" />
              <svg
                viewBox="0 0 400 160"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <g
                  :transform="
                    'rotate(' + [-26, 32, 0, 60, -12, 15, -48][i] + ' 200 80)'
                  "
                >
                  <circle
                    cx="255"
                    cy="80"
                    :r="i % 2 ? 65 : 45"
                    fill="var(--ball)"
                  />
                  <ellipse
                    v-for="j in 8"
                    cx="200"
                    cy="80"
                    :rx="75 + j * 23"
                    :ry="(i === 2 ? 70 : 15) + j * 9"
                    fill="none"
                    stroke="currentColor"
                    :stroke-width="j === 4 ? 3 : 1"
                    :transform="'rotate(' + (i === 2 ? j * 8 : 0) + ' 200 80)'"
                  />
                </g></svg
              ><component class="icon" :is="icon" :size="34" />
            </div>
            <h3>{{ name }}</h3>
            <p>{{ t[15 + i] }}</p>
            <small>{{ url }}</small></a
          ></template
        >
      </div>
    </section>
    <section class="info">
      <div class="wrap">
        <article id="about">
          <h2>{{ t[3] }}</h2>
          <p>{{ t[8] }}</p>
          <a href="https://vi.spacelibre.cn">spacelibre VI ↗</a>
        </article>
        <article id="join">
          <h2>{{ t[4] }}</h2>
          <p>{{ t[22] }}</p>
          <a :href="git + '?tab=repositories'">GitHub ↗</a>
        </article>
      </div>
    </section>
  </main>
  <footer class="wrap">
    <img :src="themed(mark)" alt="spacelibre" />© 2026 spacelibre
  </footer>
</template>
