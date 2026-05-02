<script setup lang="ts">
import { onMounted, onUnmounted, watch } from 'vue';
import type { Memory } from '../types';
import { useStoryTimer } from '../composables/useStoryTimer';
import { ref } from 'vue';

let pressStartTime = 0;
const LONG_PRESS_THRESHOLD = 200;

const handlePressStart = () => {
    pressStartTime = Date.now();
    // freeze timer on tap
    pause();
};


const handlePressEnd = (direction: 'next' | 'prev' | 'none') => {
    const pressDuration = Date.now() - pressStartTime;
    resume();

    // if user held for less than 200ms, then its a tap
    if (pressDuration < LONG_PRESS_THRESHOLD && direction !== 'none') {
        emit(direction);
    }
};

const props = defineProps<{
  stories: Memory[];
  initialIndex: number;
}>();

const emit = defineEmits(['close', 'next', 'prev']);

const { progress, start, pause, resume, stop } = useStoryTimer();

// init timer
onMounted(() => {
  startStory();
});

const startStory = () => {
  const currentStory = props.stories[props.initialIndex];
  start(currentStory.duration, () => {
    emit('next'); // auto advance when timer is finished
  });
};

// restart timer on index change
watch(() => props.initialIndex, () => {
  startStory();
});

onUnmounted(() => {
  stop();
});
</script>

<template>
  <div 
    class="viewer-container"
    @mousedown="pause"
    @mouseup="resume"
    @touchstart="pause"
    @touchend="resume"
  >
    <!-- progress bars -->
    <div class="progress-container">
      <div 
        v-for="(story, index) in stories" 
        :key="story.id"
        class="progress-track"
      >
        <div 
          class="progress-fill"
          :style="{ 
            // prev stay full, current bar is animated, later bars stay empty
            width: index < initialIndex ? '100%' : (index === initialIndex ? progress + '%' : '0%') 
          }"
        ></div>
      </div>
    </div>

    <!-- nav areas (go back, go forward) -->
    <div class="nav-zones">
      <!-- go back -->
      <div 
        class="zone left"
        @mousedown.stop="handlePressStart"
        @mouseup.stop="handlePressEnd('prev')"
        @touchstart.stop="handlePressStart"
        @touchend.stop="handlePressEnd('prev')"
      ></div>

      <!-- go forward -->
      <div 
        class="zone right"
        @mousedown.stop="handlePressStart"
        @mouseup.stop="handlePressEnd('next')"
        @touchstart.stop="handlePressStart"
        @touchend.stop="handlePressEnd('next')"
      ></div>
    </div>

    <!-- stories -->
    <Transition name="slide-up" mode="out-in">
      <div :key="stories[initialIndex].id" class="content-layer">
        <img :src="stories[initialIndex].url" class="main-media" />
        
        <div class="meta-layer">
          <h2>{{ stories[initialIndex].title }}</h2>
          <p>{{ stories[initialIndex].date }}</p>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.viewer-container {
  position: relative;
  width: 100%;
  height: 100vh;
  max-width: 500px;
  background: black;
  overflow: hidden;
  box-shadow: 0 0 100px rgba(0,0,0,0.5);
  display: flex;
  flex-direction: column;
}

/* progress bars */
.progress-container {
  position: absolute;
  top: 1rem;
  left: 0.5rem;
  right: 0.5rem;
  display: flex;
  gap: 4px;
  z-index: 10;
}

.progress-track {
  height: 3px;
  flex: 1;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 2px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: white;
  /* smooth bar movement */
  transition: width 0.1s linear;
}

.nav-zones {
  position: absolute;
  inset: 0;
  display: flex;
  z-index: 5;
  
  .zone {
    flex: 1;
    height: 100%;
    cursor: pointer;
  }
}

.content-layer {
  flex: 1;
  display: flex;
  flex-direction: column;
  position: relative;
}

.main-media {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.meta-layer {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 3rem 1.5rem 1.5rem;
  background: linear-gradient(transparent, rgba(0,0,0,0.8));
  color: white;
  
  h2 { font-size: 1.5rem; margin-bottom: 0.25rem; }
  p { opacity: 0.7; font-size: 0.9rem; }
}

/* transitions */
.slide-up-enter-active, .slide-up-leave-active {
  transition: all 0.5s var(--transition-smooth);
}
.slide-up-enter-from { opacity: 0; transform: scale(1.1); }
.slide-up-leave-to { opacity: 0; transform: scale(0.9); }
</style>
