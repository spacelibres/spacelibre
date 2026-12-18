<script setup>
import { computed, ref, watch } from "vue";
import { guide, focus } from "./mission";
import { twoline2satrec, sgp4 } from "satellite.js";
import data from "./orbit.json?raw";
const sample = JSON.parse(data);
const props = defineProps({ lang: String });
const language = ref("en");
watch(
  () => props.lang,
  (l) => (language.value = guide[l] ? l : "en"),
  { immediate: true },
);
const m = computed(() => guide[language.value]);
const groups = [
  [["ESA · dSGP4", "esa/dSGP4", "GPL-3.0"]],
  [
    ["NASA · NOS3", "nasa/nos3", "NOSA 1.3"],
    ["NASA · cFS", "nasa/cFS", "Apache-2.0"],
    ["NASA · F´", "nasa/fprime", "Apache-2.0"],
  ],
  [
    [
      "ESA · NanoSat MO Framework",
      "esa/nanosat-mo-framework",
      "ESA-PL 2.4 Weak Copyleft",
    ],
  ],
];
const results = ref([]);
function run() {
  try {
    results.value = sample.samples.map(({ minutes, position_km }) => {
      const { position: p } = sgp4(twoline2satrec(...sample.tle), minutes);
      const error =
        Math.hypot(
          p.x - position_km[0],
          p.y - position_km[1],
          p.z - position_km[2],
        ) * 1000;
      if (!Number.isFinite(error)) throw Error();
      return error;
    });
  } catch {
    results.value = null;
  }
}
</script>
<template>
  <section class="wrap mission" id="satellites">
    <div class="row">
      <h2>{{ focus[lang].split("|")[0] }}</h2>
      <div class="tabs">
        <button
          v-for="(label, key) in {
            zh: '简体中文',
            'zh-Hant': '繁體中文',
            en: 'English',
          }"
          :aria-pressed="language === key"
          @click="language = key"
        >
          {{ label }}
        </button>
      </div>
    </div>
    <div :lang="language" dir="ltr">
      <div class="intro">
        <div>
          <h3>{{ m[0] }}</h3>
          <p>{{ m[1] }}</p>
        </div>
        <a
          href="https://www.nasa.gov/image-article/elana-19-stf-1/"
          target="_blank"
          >NASA / STF-1 · {{ m[19] }} ↗</a
        >
      </div>
      <h3>{{ m[21] }}</h3>
      <p>{{ m[18] }}</p>
      <div class="steps">
        <article v-for="(group, i) in groups">
          <small>0{{ i + 1 }} / CubeSat</small>
          <h3>{{ m[i * 2 + 2] }}</h3>
          <p>{{ m[i * 2 + 3] }}</p>
          <a
            v-for="[name, path, license] in group"
            :href="'https://github.com/' + path"
            target="_blank"
            >{{ name }} ↗ <em>{{ license }}</em></a
          >
        </article>
      </div>
      <div class="lab">
        <div>
          <h3>{{ m[8] }}</h3>
          <p>{{ m[9] }}</p>
          <p>{{ m[12] }}</p>
          <a :href="sample.source">{{ m[13] }} ↗</a> ·
          <a
            :href="
              'data:application/json;charset=utf-8,' + encodeURIComponent(data)
            "
            download="orbit.json"
            >{{ m[22] }} ↗</a
          >
          ·
          <a
            href="https://github.com/spacelibres/spacelibre/blob/main/reference.py"
            >{{ m[14] }} ↗</a
          >
        </div>
        <div>
          <button @click="run">{{ m[10] }} →</button
          ><output aria-live="polite"
            ><template v-if="results?.length"
              >{{ m[11] }} · {{ Math.max(...results).toExponential(3) }} m
              <code v-for="(error, i) in results"
                >T + {{ sample.samples[i].minutes }} min Δr =
                {{ error.toExponential(3) }} m</code
              ></template
            ><template v-else-if="!results">{{ m[23] }}</template></output
          >
          <a
            href="https://github.com/spacelibres/spacelibre/issues/new?title=SGP4%2034427"
            >{{ m[20] }} ↗</a
          >
        </div>
      </div>
      <h3>{{ m[15] }}</h3>
      <p>{{ m[16] }}</p>
      <p>{{ m[17] }}</p>
    </div>
  </section>
</template>
<style scoped>
.mission {
  padding: 54px 0 20px;
  border-bottom: 1px solid var(--line);
  overflow-wrap: anywhere;
}
.tabs button {
  padding: 9px;
  color: var(--ink);
}
.tabs [aria-pressed="true"] {
  background: var(--surface);
  color: var(--primaryOnLight);
  border-radius: 8px;
}
.intro,
.lab,
.steps {
  display: grid;
  gap: 28px;
  margin: 28px 0;
  grid-template-columns: 2fr 1fr;
}
.intro,
.lab {
  background: var(--surface);
  padding: 32px;
  border-radius: 16px;
  align-items: center;
}
.intro a {
  text-align: center;
}
.mission h3 {
  margin: 0 0 12px;
  font-size: 22px;
}
.mission p {
  margin: 0 0 14px;
}
.steps {
  grid-template-columns: repeat(3, 1fr);
}
.steps article {
  border-top: 2px solid var(--primary);
  padding-top: 16px;
}
.steps small {
  display: block;
  margin: 0 0 12px;
}
.mission a {
  color: var(--primaryOnLight);
  line-height: 1.8;
}
.mission a:hover {
  text-decoration: underline;
}
.steps a,
em,
code,
output {
  display: block;
}
em {
  font: 13px monospace;
  color: var(--ink);
  margin-bottom: 10px;
}
.lab {
  background: var(--deep);
  color: var(--card);
}
.lab p {
  color: var(--surface);
}
.lab a {
  color: color-mix(in srgb, var(--primary) 42%, white);
}
.lab button {
  background: var(--card);
  padding: 12px 18px;
  border-radius: 8px;
}
output {
  margin: 16px 0;
  line-height: 1.9;
}
code {
  font-size: 13px;
}
@media (max-width: 900px) {
  .intro,
  .lab,
  .steps {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .intro,
  .lab {
    padding: 20px;
  }
  .intro a {
    text-align: start;
  }
}
</style>
