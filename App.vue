<script setup>
import Catalog from "./Catalog.vue";
import catalog from "./catalog.json";
import repositories from "./repos.json";
import Mission from "./Mission.vue";
import { focus, guide } from "./mission";
const missionCopy = computed(() => guide[lang.value]);
import Sky from "./Sky.vue";
import { computed, ref, watchEffect } from "vue";
import {
  ArrowUpRight,
  ArrowRight,
  Globe2,
  ChevronDown,
  Github,
  Heart,
  Building2,
  Mail,
  Satellite,
  Orbit,
  RadioTower,
  Earth,
  Sun,
  Telescope,
  Compass,
  Palette,
  Menu,
  X,
} from "lucide-vue-next";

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
const autoLabels = {
  zh: "跟随系统",
  "zh-Hant": "跟隨系統",
  en: "Use system language",
  ja: "システム言語",
  ko: "시스템 언어",
  it: "Lingua di sistema",
  nl: "Systeemtaal",
  pl: "Język systemu",
  uk: "Мова системи",
  tr: "Sistem dili",
  id: "Bahasa sistem",
  vi: "Ngôn ngữ hệ thống",
  hi: "सिस्टम की भाषा",
  fa: "زبان سیستم",
  he: "שפת המערכת",
  sv: "Systemspråk",
  es: "Idioma del sistema",
  fr: "Langue du système",
  de: "Systemsprache",
  ar: "لغة النظام",
  pt: "Idioma do sistema",
  ru: "Язык системы",
};
function detectLanguage() {
  const preferences = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];
  for (const tag of preferences) {
    if (!tag) continue;
    try {
      const locale = new Intl.Locale(tag);
      if (locale.language === "zh")
        return locale.maximize().script === "Hant" ? "zh-Hant" : "zh";
      if (Object.prototype.hasOwnProperty.call(locales, locale.language))
        return locale.language;
    } catch {
      continue;
    }
  }
  return "en";
}
// The legacy locale key also held automatic results, so it cannot identify a manual choice.
const saved = localStorage.getItem("languageOverride");
const preference = ref(
  Object.prototype.hasOwnProperty.call(locales, saved) ? saved : "auto",
);
const detected = ref(detectLanguage());
window.addEventListener("languagechange", () => {
  detected.value = detectLanguage();
});
const lang = computed(() =>
  preference.value === "auto" ? detected.value : preference.value,
);
const t = computed(() => locales[lang.value].split("|"));
watchEffect(() => {
  if (preference.value === "auto") localStorage.removeItem("languageOverride");
  else localStorage.setItem("languageOverride", preference.value);
  document.documentElement.lang = lang.value;
  document.documentElement.dir = ["ar", "fa", "he"].includes(lang.value)
    ? "rtl"
    : "ltr";
  document.title = "spacelibre · " + focus[lang.value] + " · " + t.value[5];
});
import sponsorship from "./sponsorship";
const support = computed(() => sponsorship[lang.value].split("|"));
const email = "37892215@qq.com";
const git = "https://github.com/spacelibres";
const projects = [
  ["LEOPNT", "www.leopnt.net", 1, Satellite],
  ["STKCraft", "www.stkcraft.com", 2, Orbit],
  ["LeoSOP", "www.leosop.com", 1, RadioTower],
  ["God’s Eye", "godseye.spacelibre.cn", 2, Earth],
  ["Solar System", "solarsystem.spacelibre.cn", 2, Sun],
  ["SpaceEyes", "www.spaceeyes.cn", 2, Telescope],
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
      <label class="palette"
        ><Palette :size="18" /><select aria-label="VI" v-model.number="theme">
          <option v-for="(item, i) in tokens" :value="i">
            {{ item.name }}
          </option>
        </select></label
      >
      <label
        ><Globe2 :size="18" />{{ t[0] }}<ChevronDown :size="15" /><select
          aria-label="Language"
          v-model="preference"
        >
          <option value="auto">
            {{ autoLabels[lang] }} · {{ locales[detected].split("|")[0] }}
          </option>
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
      <Sky />
      <div class="wrap stage">
        <div class="copy">
          <strong><i />{{ t[5] }}</strong>
          <h1>
            {{ t[6] }}<span>{{ t[7] }}</span>
          </h1>
          <p>{{ missionCopy[36] }}</p>
          <div class="actions">
            <a class="primary" href="#satellites"
              >{{ focus[lang] }}<ArrowRight :size="19" /></a
            ><a :href="git" target="_blank"
              ><Github :size="20" />GitHub<ArrowUpRight :size="16"
            /></a>
            <a href="#sponsor"><Heart :size="18" />{{ support[0] }}</a>
          </div>
          <div class="swatches">
            <button
              v-for="(item, i) in tokens"
              :title="item.name"
              :aria-label="item.name"
              :aria-pressed="theme === i"
              @click="theme = i"
              :style="{ '--tone': item.colors.primary }"
            ></button>
          </div>
        </div>
      </div>
    </section>
    <Mission :lang="lang" />
    <section class="wrap" id="projects">
      <div class="row">
        <h2>
          {{ t[10] }} <sup>{{ String(projects.length).padStart(2, "0") }}</sup>
        </h2>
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
      <a class="repojump" href="#repositories"
        >{{ catalog[lang].ui[0] }} · {{ repositories.length }} ↓</a
      >
      <p class="project-intro">{{ missionCopy[32] }}</p>
      <div class="grid">
        <template v-for="([name, url, type, icon], i) in projects"
          ><a
            v-if="!filter || type === filter"
            :href="'https://' + url"
            target="_blank"
            ><ArrowUpRight class="out" :size="18" /><component
              class="icon"
              :is="icon"
              :size="25"
            />
            <h3>{{ name }}</h3>
            <p>{{ t[15 + i] }}</p>
            <small>{{ url }}</small></a
          ></template
        >
      </div>
    </section>
    <Catalog :lang="lang" :all="t[11]" />
    <section class="wrap" id="sponsor">
      <div>
        <h2>{{ support[0] }}</h2>
        <p>{{ missionCopy[33] }}</p>
        <p>{{ support[3] }}</p>
        <bdi>{{ email }}</bdi>
      </div>
      <div class="channels">
        <a
          v-for="(icon, index) in [Heart, Building2]"
          :href="
            'mailto:' +
            email +
            '?subject=' +
            encodeURIComponent('spacelibre · ' + support[index + 1])
          "
          ><component :is="icon" :size="24" /><b>{{ support[index + 1] }}</b
          ><small>{{ support[4] }} <Mail :size="16" /></small
        ></a>
      </div>
    </section>
    <section class="info">
      <div class="wrap">
        <article id="about">
          <h2>{{ t[3] }}</h2>
          <p>{{ t[8] }}</p>
          <p>{{ missionCopy[35] }}</p>
          <a href="https://vi.spacelibre.cn">spacelibre VI ↗</a>
        </article>
        <article id="join">
          <h2>{{ t[4] }}</h2>
          <p>{{ missionCopy[34] }}</p>
          <a :href="git + '?tab=repositories'">GitHub ↗</a>
        </article>
      </div>
    </section>
  </main>
  <footer class="wrap">
    <img :src="themed(mark)" alt="spacelibre" />© 2026 spacelibre
  </footer>
</template>
