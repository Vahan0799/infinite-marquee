import * as react from 'react';
import { HTMLAttributes, ReactNode } from 'react';

type Direction = 'left' | 'right' | 'top' | 'bottom';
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

interface InfiniteMarqueeProps extends Omit<MarqueeOptions, 'elementClass'>, Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    children?: ReactNode;
    /** Controlled pause state. Hover pausing (`pauseOnHover`) still works on top of it. */
    paused?: boolean;
}
interface InfiniteMarqueeHandle {
    /** The root marquee element */
    element: HTMLDivElement | null;
    pause(): void;
    resume(): void;
}
declare const InfiniteMarquee: react.ForwardRefExoticComponent<InfiniteMarqueeProps & react.RefAttributes<InfiniteMarqueeHandle>>;

export { InfiniteMarquee, InfiniteMarquee as default };
export type { Direction, GapOptions, InfiniteMarqueeHandle, InfiniteMarqueeProps, MarqueeCallbacks, MarqueeOptions, MobileSettings };
