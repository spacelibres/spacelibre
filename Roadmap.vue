<script setup>
import { computed } from "vue";
import copy from "./roadmap.json";
const props = defineProps({ lang: String });
const r = computed(() => copy[props.lang]);
const phases = ["1", "2–3", "4", "5–6", "7–9", "10", "11", "12", "13–15", "16"];
</script>
<template>
  <section id="roadmap">
    <h3>{{ r[0] }}</h3>
    <p>
      {{ r[1] }}
      <a
        href="https://www.nasa.gov/wp-content/uploads/2017/03/nasa_csli_cubesat_101_508.pdf#page=17"
        target="_blank"
        >NASA · CubeSat 101 §2 ↗</a
      >
    </p>
    <details v-for="(phase, i) in phases" :key="phase" :open="i === 0">
      <summary>
        <bdi>{{ String(i + 1).padStart(2, "0") }}</bdi
        ><b>{{ r[4 + i * 4] }}</b
        ><small dir="ltr">NASA · {{ phase }}</small>
      </summary>
      <div>
        <p>{{ r[5 + i * 4] }}</p>
        <dl>
          <dt>{{ r[2] }}</dt>
          <dd>{{ r[6 + i * 4] }}</dd>
          <dt>{{ r[3] }}</dt>
          <dd>{{ r[7 + i * 4] }}</dd>
        </dl>
      </div>
    </details>
    <p class="next">{{ r[44] }}</p>
  </section>
</template>
<style scoped>
#roadmap {
  margin: 44px 0;
  scroll-margin-top: 16px;
}
h3 {
  font-size: 26px;
}
a,
bdi,
dt {
  color: var(--primaryOnLight);
}
details {
  border-block-start: 1px solid var(--line);
}
summary {
  display: flex;
  align-items: center;
  gap: 18px;
  cursor: pointer;
  padding: 18px 8px;
}
summary::-webkit-details-marker {
  display: none;
}
summary::after {
  content: "+";
  font-size: 22px;
}
details[open] summary::after {
  content: "−";
}
small {
  margin-inline-start: auto;
  white-space: nowrap;
}
bdi {
  font: 18px monospace;
}
details div {
  background: var(--surface);
  padding: 20px 24px;
  margin-bottom: 16px;
  border-radius: 12px;
}
dl {
  display: grid;
  grid-template-columns: minmax(90px, 20%) 1fr;
  gap: 10px;
  line-height: 1.65;
  margin: 0;
}
dd {
  margin: 0;
}
dt {
  font-weight: bold;
}
details p {
  margin: 0 0 14px;
}
.next {
  margin-top: 22px;
}
@media (max-width: 650px) {
  summary {
    gap: 10px;
    display: grid;
    grid-template-columns: auto 1fr auto;
  }
  small {
    grid-column: 2;
    margin: 0;
  }
  summary::after {
    grid-row: 1;
    grid-column: 3;
  }
  dl {
    grid-template-columns: 1fr;
    gap: 6px;
  }
  details div {
    padding: 16px;
  }
}
</style>
