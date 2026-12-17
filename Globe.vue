<script setup>
import { onMounted, ref } from "vue";
import { geoOrthographic, geoPath, geoGraticule10 } from "d3-geo";
import { feature } from "topojson-client";
import atlas from "./land.json";
import tokens from "./palette-tokens.json";
const globe = ref();
onMounted(() => {
  const c = globe.value.getContext("2d"),
    p = geoOrthographic()
      .translate([500, 500])
      .scale(498)
      .rotate([-107, -24, -12]),
    path = geoPath(p, c);
  const { primary, primaryOnLight } = tokens[0].colors;
  c.beginPath();
  path(feature(atlas, atlas.objects.land));
  c.fill("evenodd");
  const mask = c.getImageData(0, 0, 1000, 1000).data;
  c.clearRect(0, 0, 1000, 1000);
  c.strokeStyle = primary + "36";
  c.beginPath();
  path(geoGraticule10());
  c.stroke();
  c.fillStyle = primaryOnLight;
  for (let lat = -89; lat < 90; lat += 1.12) {
    const n = Math.round(320 * Math.cos((lat * Math.PI) / 180));
    for (let i = 0; i < n; i++) {
      const location = [(i * 360) / n - 180, lat],
        [x, y] = p(location);
      if (
        Math.abs(p.invert([x, y])[1] - lat) > 0.001 ||
        !mask[(Math.floor(y) * 1000 + Math.floor(x)) * 4 + 3]
      )
        continue;
      c.beginPath();
      c.arc(x, y, 3.6 - Math.hypot(x - 500, y - 500) / 420, 0, 7);
      c.fill();
    }
  }
});
</script>
<template>
  <div class="art" aria-hidden="true">
    <canvas ref="globe" width="1000" height="1000"></canvas>
    <svg viewBox="-400 -300 800 600">
      <g fill="none" stroke="var(--primary)">
        <ellipse rx="360" ry="125" transform="rotate(-24)" stroke-width="2" />
        <ellipse rx="297" ry="159" transform="rotate(39)" opacity=".56" />
        <ellipse
          rx="272"
          ry="193"
          transform="rotate(-66)"
          stroke-dasharray="4 5"
          opacity=".65"
        />
        <circle r="258" stroke-dasharray="1 6" opacity=".46" />
      </g>
      <g
        v-for="([x, y, r], i) in [
          [329, -146, 9],
          [-255, 185, 7],
          [231, 187, 6],
          [-180, -105, 6],
          [0, -258, 4],
        ]"
        :transform="'translate(' + x + ' ' + y + ')'"
        :fill="
          i === 0 || i === 3 ? 'var(--secondary)' : 'var(--primaryOnLight)'
        "
      >
        <circle :r="r + 8" opacity=".14" />
        <circle :r="r" stroke="white" stroke-width="2" />
      </g>
    </svg>
  </div>
</template>
