<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useTheme } from './composables/useTheme';
import type { Memory } from './types';
import memoriesData from './data/memories.json';
import StoryCircle from './components/StoryCircle.vue';
import StoryViewer from './components/StoryViewer.vue';

// current story sequence
const memories = ref<Memory[]>(memoriesData as Memory[]);
const activeStoryIndex = ref<number | null>(null);

// update CSS dynamically
const { setTheme } = useTheme();

// set apps colours based on first memory
onMounted(() => {
  setTheme(memories.value[0].theme);
});

// activates full screen viewer and triggers engine to update UI theme
const openStory = (index: number) => {
  activeStoryIndex.value = index;
  setTheme(memories.value[index].theme);
};

const closeStory = () => {
  activeStoryIndex.value = null;
};
</script>

<template>
  <!-- root container -->
  <main class="app-container">
    
    <header class="app-header">
      <h1>Memories <span class="year">2025</span></h1>
    </header>

    <!-- row of icons -->
    <div class="stories-feed">
      <StoryCircle 
        v-for="(story, index) in memories" 
        :key="story.id" 
        :story="story"
        @click="openStory(index)"
      />
    </div>

    <!-- StoryViewer -->
    <Transition name="fade">
      <div v-if="activeStoryIndex !== null" class="story-viewer-overlay">

        <div
          class="dynamic-bg"
          :style="{ backgroundImage: `url(${memories[activeStoryIndex].url})`}"
        ></div>

        <StoryViewer 
          :stories="memories" 
          :initial-index="activeStoryIndex"
          @next="activeStoryIndex = (activeStoryIndex + 1) % memories.length"
          @prev="activeStoryIndex = activeStoryIndex > 0 ? activeStoryIndex - 1 : 0"
          @close="closeStory"
        />
        <button class="close-btn" @click="closeStory">×</button>
      </div>
    </Transition>

  </main>
</template>

<style scoped>
/* main layout */
.app-header {
  padding: 4rem 2rem 2rem;
  text-align: center;
  
  h1 {
    /* fluid typography */
    font-size: clamp(2rem, 8vw, 4rem);
    font-weight: 800;
    letter-spacing: -0.05em;
    
    .year {
      opacity: 0.4;
      font-weight: 300;
    }
  }
}

.stories-feed {
  display: flex;
  gap: 1.5rem;
  padding: 2rem;
  overflow-x: auto;
  width: 100%;
  justify-content: center;
  
  /* hide scrollbars */
  &::-webkit-scrollbar { display: none; }
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.story-viewer-overlay {
  position: fixed;
  /* top/right/bottom/left = 0 */
  inset: 0;
  z-index: 100;
  background: var(--theme-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
}

.dynamic-bg {
  position: absolute;
  inset: -50px;
  background-size: cover;
  background-position: center;
  /* depth effect */
  filter: blue(60px) brightness(0.6);
  opacity: 0.6;
  z-index: -1;
  transition: background-image 0.8s var(--transition-smooth);
}

.close-btn {
  position: absolute;
  top: 2rem;
  right: 2rem;
  background: none;
  border: none;
  color: white;
  font-size: 2.5rem;
  cursor: pointer;
  z-index: 110;
}

/* vue transition classes */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s var(--transition-smooth);
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
