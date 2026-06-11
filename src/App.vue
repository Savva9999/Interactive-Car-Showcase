<script setup>
import { cars } from './data/cars'
import { useCarSlider } from './composables/useCarSlider'

import CarImage from './components/CarImage.vue'
import CarInfo from './components/CarInfo.vue'

const { current, nextCar } = useCarSlider(cars)
</script>

<template>
  <div
    class="container"
    :style="{
      '--top1': cars[current].bgTop1,
      '--top2': cars[current].bgTop2,
      '--bottom1': cars[current].bgBottom1,
      '--bottom2': cars[current].bgBottom2,
      '--glow': cars[current].glow,
      background: cars[current].bodyBg
    }"
  >

    <img
      :src="cars[current].flag"
      class="flag"
    >

    <CarImage
      :image="cars[current].image"
      :bottom="cars[current].bottom"
    />

    <CarInfo
      :car="cars[current]"
      @next="nextCar"
    />

  </div>
</template>

<style>
  @import url('https://fonts.googleapis.com/css2?family=Bruno+Ace&family=Playwrite+US+Modern:wght@100..400&family=Zalando+Sans:ital,wght@0,200..900;1,200..900&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    overflow: hidden;
  }

  .container {
    width: 100vw;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    position: relative;
    overflow: hidden;
    isolation: isolate;
    background:
      conic-gradient(
        from 180deg at 25% 25%,
        var(--top1) 0deg,
        var(--top2) 60deg,
        var(--top1) 360deg
      ),
      conic-gradient(
        from 0deg at 75% 25%,
        var(--top1) 0deg,
        var(--top2) 130deg,
        var(--top1) 360deg
      ),
      linear-gradient(
        180deg,
        transparent 0%,
        transparent 50%,
        var(--bottom1) 75%,
        var(--bottom2) 100%
      ),
      linear-gradient(
        180deg,
        transparent 0%,
        transparent 50%,
        var(--bottom1) 75%,
        var(--bottom2) 100%
      );

    transition:
      background 1s ease;
  }

  .container::before {
    content: "";
    position: absolute;
    inset: -40%;
    background: linear-gradient(
      105deg,
      transparent 40%,
      rgba(255,255,255,0.12) 45%,
      rgba(255,255,255,0.05) 50%,
      transparent 55%
    );

    transform: rotate(10deg);
    animation: sheenMove 6s ease-in-out infinite;
    mix-blend-mode: overlay;
    filter: blur(90px);
    opacity: 0.55;
    transition: 1s;
  }

  @keyframes sheenMove {
    0% {
      transform: translateX(-40%) rotate(10deg);
    }
    50% {
      transform: translateX(40%) rotate(10deg);
    }
    100% {
      transform: translateX(-40%) rotate(10deg);
    }
  }

  .container::after {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;

    background:
      radial-gradient(
        circle at 20% 30%,
        rgba(255,255,255,0.08),
        transparent 40%
      ),
      radial-gradient(
        circle at 80% 70%,
        rgba(0,0,0,0.18),
        transparent 55%
      ),
      linear-gradient(
        120deg,
        rgba(255,255,255,0.05),
        transparent 40%,
        rgba(0,0,0,0.08)
      );

    mix-blend-mode: soft-light;
    opacity: 0.9;
  }

  .redcar {
    width: 87%;
    height: 600px;
    object-fit: contain;
    position: absolute;
    left: 40px;
    z-index: 2;
    transform:
    translate3d(0,0,0)
    rotate(-2.5deg);
    transform-origin: center bottom;
    transition:
      transform 1s ease,
      opacity 1s ease;
    will-change: transform;
    filter:
      drop-shadow(0 20px 40px rgba(0,0,0,0.35))
      contrast(1.05)
      saturate(1.1);
  }


  .infoContainer {
    margin-top: 12px;
    width: 565px;
    height: 650px;
    border: 1px solid white;
    border-radius: 35px;
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(5px);
    color: white;
    z-index: 3;
    margin-right: 128px;
    padding: 17px;
    display: flex;
    flex-direction: column;
    position: relative;
    transition: transform 0.8s, opacity 0.8s;
  }

  .top {
    display: flex;
    justify-content: space-between;
  }

  .top h1 {
    margin: 35px 0 0 24px;
    font-size: 30px;
    font-family: "Bruno Ace";
    color: white;
  }

  .logo {
    width: 200px;
  }

  .flag {
    position: absolute;
    top: 0;
    left: 0;
    width: 70vw;
    height: 100vh;
    object-fit: cover;
    z-index: 2;
    pointer-events: none;
    object-position: left center;

    filter: saturate(1.2) contrast(1.1);
  }

  .flag::after {
    content: "";
  }
  
  .specs {
    margin: 10px 0 0 30px;
  }

  .specs li,
  .description p,
  .bottom h2,
  button {
    font-family: "Bruno Ace";
  }

  .specs li {
    font-size: 22px;
    line-height: 1.2;
    margin-bottom: 4px;
  }

  .description {
    margin-top: 40px;
  }

  .description p {
    font-size: 22px;
    line-height: 1.2;
    text-align: justify;
  }

  .bottom {
    margin-top: auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .bottom h2 {
    font-size: 20px;
  }

  .bottom span {
    color: red;
  }

  .buttons {
    display: flex;
    gap: 15px;
  }

  button {
    width: 145px;
    height: 42px;
    border-radius: 20px;
    border: 4px solid white;
    background: transparent;
    color: white;
    font-size: 20px;
    cursor: pointer;
    transition: 0.3s;
  }

  button:hover {
    background: white;
    color: black;
  }

  .carExit {
    transform:
      translate3d(1400px, 0, 0)
      rotate(-2.5deg);
  }

  .carEnter {
    animation: enterCar 1.1s ease;
  }

  @keyframes enterCar {
    from {
      transform:
        translateX(-1400px)
        rotate(-2.5deg);
    }

    to {
      transform:
        translate3d(0, 0, 0)
        rotate(-2.5deg);
    }
  }

  .cardFlip {
    transform: rotateY(90deg);
    opacity: 0;
  }

  .cardShow {
    animation: showCard 1s ease;
  }

  @keyframes showCard {
    from {
      transform: rotateY(-90deg);
      opacity: 0;
    }

    to {
      transform: rotateY(0);
      opacity: 1;
    }
  }
</style>

