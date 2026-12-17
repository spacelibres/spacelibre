<script setup>
import { onMounted, ref } from "vue";
const sky = ref();
onMounted(() => {
  const ctx = sky.value.getContext("2d");
  let seed = 49;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 1700; i++) {
    const x = random() * 2200,
      y = random() * 900,
      r = random() ** 5 * 2 + 0.4;
    ctx.fillStyle = "rgba(255,255,255," + (0.15 + random() * 0.8) + ")";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 7);
    ctx.fill();
    if (r > 2.25) {
      ctx.fillRect(x - 6, y, 12, 0.8);
      ctx.fillRect(x, y - 6, 0.8, 12);
    }
  }
});
</script>
<template>
  <div class="sky" aria-hidden="true">
    <canvas ref="sky" width="2200" height="900" />
    <svg viewBox="0 0 1440 600" preserveAspectRatio="none">
      <defs>
        <linearGradient id="fade">
          <stop stop-color="var(--primary)" />
          <stop offset=".36" stop-color="var(--primary)" stop-opacity="0" />
          <stop offset=".65" stop-color="var(--secondary)" stop-opacity="0" />
          <stop offset="1" stop-color="var(--secondary)" />
        </linearGradient>
      </defs>
      <g stroke="url(#fade)" fill="none">
        <ellipse
          v-for="i in 4"
          cx="720"
          cy="295"
          :rx="725 + i * 48"
          :ry="198 + i * 24"
          transform="rotate(-14 720 295)"
          :stroke-dasharray="i === 2 ? '3 6' : 'none'"
          :opacity="i === 1 ? 0.95 : 0.45"
        />
      </g>
    </svg>
    <div class="moon"></div>
    <div class="limb"></div>
    <div class="sun"></div>
  </div>
</template>
<style scoped>
.sky,
.sky canvas,
.sky svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.sky {
  background:
    radial-gradient(
      ellipse at 50% 105%,
      color-mix(in srgb, var(--primary) 48%, transparent),
      transparent 59%
    ),
    radial-gradient(
      ellipse at 100% 45%,
      color-mix(in srgb, var(--secondary) 16%, transparent),
      transparent 39%
    ),
    linear-gradient(
      170deg,
      var(--deep),
      color-mix(in srgb, var(--deep) 52%, black)
    );
}
.sky canvas {
  mask-image: radial-gradient(ellipse, transparent 10%, black 72%);
}
.limb {
  position: absolute;
  width: 146%;
  height: 112%;
  border-radius: 50%;
  left: -23%;
  top: 83%;
  background: radial-gradient(
    ellipse at 48% 0%,
    color-mix(in srgb, var(--primary) 36%, var(--deep)),
    var(--deep) 22%,
    black 65%
  );
  box-shadow:
    0 -2px 3px var(--card),
    0 -6px 14px var(--primary),
    0 -18px 66px var(--primary),
    inset 0 6px 14px var(--primary);
}
.sun {
  position: absolute;
  top: 83%;
  left: 49%;
  width: 32%;
  height: 70px;
  transform: translate(-50%, -50%);
  background: radial-gradient(
    ellipse,
    white 1%,
    var(--accent) 4%,
    transparent 54%
  );
  filter: blur(4px);
  mix-blend-mode: screen;
}
.moon {
  position: absolute;
  top: 19%;
  right: 10%;
  width: clamp(46px, 7vw, 132px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(
    circle at 70% 26%,
    var(--deep) 42%,
    var(--secondary) 72%,
    var(--accent)
  );
  box-shadow: -5px 7px 38px
    color-mix(in srgb, var(--secondary) 35%, transparent);
}
@media (max-width: 800px) {
  .moon {
    top: 3%;
    right: 4%;
    width: 34px;
  }
  .sky svg {
    display: none;
  }
  .limb,
  .sun {
    top: 88%;
  }
  .sky canvas {
    width: 220%;
    left: -60%;
  }
}
</style>
