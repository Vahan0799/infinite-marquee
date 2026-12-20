type Direction = 'left' | 'right' | 'top' | 'bottom';
type ScrollType = 'horizontal' | 'vertical';
interface MarqueeCallbacks {
    beforeInit?: () => void;
    afterInit?: () => void;
    pauseAnimation?: () => void;
    resumeAnimation?: () => void;
}
interface GapOptions {
    vertical?: string;
    horizontal?: string;
}
interface MobileSettings {
    direction?: Direction;
    speed?: number;
    gap?: GapOptions;
    spaceBetween?: string;
}
/** Every option except `element` – shared by the vanilla class and the React component */
interface MarqueeOptions {
    direction?: Direction;
    spaceBetween?: string;
    gap?: GapOptions;
    speed?: number;
    fullContainer?: boolean;
    fullContainerWidth?: number;
    smoothEdges?: boolean;
    pauseOnHover?: boolean;
    duplicateCount?: number;
    duplicateInnerElements?: boolean;
    breakpointSize?: number;
    mobileSettings?: MobileSettings;
    destroyOnDesktop?: boolean;
    destroyOnMobile?: boolean;
    elementClass?: string;
    on?: MarqueeCallbacks;
    debugging?: boolean;
}
interface InfiniteMarqueeOptions extends MarqueeOptions {
    element: string | HTMLElement | HTMLElement[] | NodeListOf<HTMLElement>;
}
/** Options after defaults are applied */
interface MarqueeSettings {
    direction: Direction;
    spaceBetween: string;
    gap: Required<GapOptions>;
    speed: number;
    fullContainer: boolean;
    fullContainerWidth: number;
    smoothEdges: boolean;
    pauseOnHover: boolean;
    duplicateCount: number;
    duplicateInnerElements: boolean;
    breakpointSize: number;
    desktopBreakpoint: number;
    mobileSettings: MobileSettings;
    destroyOnDesktop: boolean;
    destroyOnMobile: boolean;
    elementClass: string;
    on: MarqueeCallbacks;
    scrollType: ScrollType;
    debugging: boolean;
}

declare function debounce<T extends (...args: any[]) => void>(fn: T, delay?: number): (...args: Parameters<T>) => void;

interface InfiniteMarquee extends MarqueeSettings {
}
declare class InfiniteMarquee {
    element: HTMLElement | HTMLElement[];
    animateMotion: boolean;
    isMarqueeInitialized: boolean;
    isDestroyed: boolean;
    /** @internal "(max-width: breakpoint)" query, shared by animation and responsive destroy */
    media?: MediaQueryList;
    /** @internal aborts every listener added by the current init() */
    session?: AbortController;
    /** @internal aborts the responsive (destroyOnMobile/Desktop) listener */
    lifecycle?: AbortController;
    constructor(options: InfiniteMarqueeOptions);
    init(): void;
    /** Reverts the DOM to its original state and removes the animation listeners (can be re-initialized with init()) */
    teardown(): void;
    /** Permanently destroys the instance: reverts the DOM and removes every listener */
    destroy(): void;
    pause(el?: HTMLElement | HTMLElement[]): void;
    resume(el?: HTMLElement | HTMLElement[]): void;
    debounce: typeof debounce;
}

export { InfiniteMarquee as default };
export type { Direction, GapOptions, InfiniteMarqueeOptions, MarqueeCallbacks, MarqueeOptions, MarqueeSettings, MobileSettings, ScrollType };
