import { ref, readonly } from 'vue';

/* manage progress bar and user inputs */
export function useStoryTimer() {
    const progress = ref(0);

    let rafId: number | null = null;
    let startTime: number | null = null;
    let pausedAt: number | null = null;
    let currentDuration = 5000;
    let onCompleteCallBack: () => void = () => {};

    /* rAF loop */
    const tick = (timestamp: number) => {
        if (!startTime) startTime = timestamp;

        const elapsed = timestamp - startTime;
        progress.value = Math.min((elapsed / currentDuration ) * 100, 100);

        if (progress.value < 100) {
            rafId = requestAnimationFrame(tick);
        } else {
            onCompleteCallBack();
        }
    };

    const start = (duration: number, callback: () => void) => {
        stop();
        currentDuration = duration;
        onCompleteCallBack = callback;
        progress.value = 0;
        startTime = null;
        pausedAt = null;
        rafId = requestAnimationFrame(tick);
    };

    const stop = () => {
        if (rafId) cancelAnimationFrame(rafId);
        progress.value = 0;
        rafId = null;
    };

    const pause = () => {
        if (rafId) {
            cancelAnimationFrame(rafId);
            pausedAt = performance.now();
            rafId = null;
        }
    };

    const resume = () => {
        if (pausedAt && startTime) {
            const pauseDuration = performance.now() - pausedAt;
            startTime += pauseDuration;
            rafId = requestAnimationFrame(tick);
            pausedAt = null;
        }
    };

    return {
        progress: readonly(progress),
        start,
        stop,
        pause,
        resume,
        
    }
}