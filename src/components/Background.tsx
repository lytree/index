import { defineVaporComponent, ref, onMounted, onUnmounted, type PropType } from 'vue';
import { useMainStore } from '@/store';
import { cn } from '@/utils/cn';
import styles from './Background.module.css';

const BG_COUNT = 10;
const BG_LOAD_TIMEOUT = 12000;

export default defineVaporComponent({
  props: {
    onLoadComplete: {
      type: Function as unknown as PropType<(() => void) | null>,
      default: null,
    },
  },
  setup(props) {
    const store = useMainStore();

    const bgUrlValue = ref('');
    const revealTimer = ref<number | undefined>(undefined);
    const fallbackTimer = ref<number | undefined>(undefined);
    let settled = false;
    let enterCompleted = false;

    const clearTimers = () => {
      if (revealTimer.value) window.clearTimeout(revealTimer.value);
      if (fallbackTimer.value) window.clearTimeout(fallbackTimer.value);
      revealTimer.value = undefined;
      fallbackTimer.value = undefined;
    };

    const reveal = (delay: number) => {
      if (settled) return;
      settled = true;
      clearTimers();
      revealTimer.value = window.setTimeout(() => {
        store.setImgLoadStatus(true);
      }, delay);
    };

    onMounted(() => {
      const idx = Math.floor(Math.random() * BG_COUNT) + 1;
      bgUrlValue.value = `/images/background${idx}.jpg`;
      // 即使图片请求失败或一直挂起，也不能让访客永久停留在载入层。
      fallbackTimer.value = window.setTimeout(() => reveal(0), BG_LOAD_TIMEOUT);
    });

    const imgLoadComplete = () => {
      reveal(Math.floor(Math.random() * (600 - 300 + 1)) + 300);
    };

    const imgLoadFailed = () => {
      reveal(0);
    };

    /** 只响应壁纸层的入场动画，避免 kenburns 的每次循环都触发 */
    const enterAnimationEnd = (event: Event) => {
      if (enterCompleted || event.target !== event.currentTarget) return;
      enterCompleted = true;
      props.onLoadComplete?.();
    };

    onUnmounted(() => {
      clearTimers();
    });

    return (
      <div class={cn(styles.root, store.backgroundShow && styles.solo)} aria-hidden="true">
        <div class={styles.film} onAnimationend={enterAnimationEnd}>
          {bgUrlValue.value ? (
            <img
              class={styles.image}
              src={bgUrlValue.value}
              alt=""
              onLoad={imgLoadComplete}
              onError={imgLoadFailed}
            />
          ) : null}
        </div>
        <div class={styles.tint} />
        <div class={styles.glow} />
        <div class={styles.vignette} />
        <div class={styles.grain} />
        <div class={cn(styles.scan, 'hidden md:block')} />
      </div>
    );
  },
});
