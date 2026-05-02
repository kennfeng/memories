<script setup lang="ts">
import type { Memory } from '../types';

// pass memory obj to give circles access to theme colors and image URL
defineProps<{
  story: Memory;
}>();
</script>

<template>
  <button class="story-circle" :aria-label="'View ' + story.title">
    <div class="ring-outer">
      <div class="ring-inner">
        <img :src="story.url" :alt="story.title" class="story-thumb" loading="lazy" />
      </div>
    </div>
    <!-- label for title -->
    <span class="story-label">{{ story.title }}</span>
  </button>
</template>

<style scoped>
.story-circle {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  background: none;
  border: none;
  cursor: pointer;
  /* UX bounce (cubic-bezier) */
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);

  &:hover {
    transform: translateY(-5px) scale(1.05);

    .ring-outer {
      padding: 4px; /* expand the ring slightly */
      border-color: var(--theme-primary);
    }
    
    .story-thumb {
      filter: grayscale(0%);
    }
  }
}

.ring-outer {
  width: 92px;
  height: 92px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.2);
  padding: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.ring-inner {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
  background: var(--theme-surface);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.story-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(20%);
  transition: filter 0.3s ease;
}

.story-label {
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--theme-text);
  max-width: 90px;
  text-align: center;
  /* for longer titles */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  opacity: 0.9;
}
</style>
