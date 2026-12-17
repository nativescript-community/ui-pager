import { EventData, View } from '@nativescript/core';
import { PagerBase, PagerItem } from './index.common';

export { ItemsSource, PagerError, PagerLog, PagerItem, type PagerProperties } from './index.common';
export type Orientation = 'horizontal' | 'vertical';

/** The `scroll` event. */
export interface PagerScrollEventData extends EventData {
    /** the page the scroll started from */
    selectedIndex: number;
    /** the page, plus the fraction scrolled towards the next one */
    currentPosition: number;
    scrollX: number;
    scrollY: number;
}

export declare class Pager extends PagerBase {
    cache: boolean;

    itemTemplateUpdated(oldData: any, newData: any): void;

    readonly android: any;
    readonly ios: any;

    scrollToIndexAnimated(index: number, animate: boolean, requestTransform?: boolean): void;

    eachChildView(callback: (child: View) => boolean): void;

    updateNativeIndex(oldIndex: number, newIndex: number): void;

    updateNativeItems(oldItems: View[], newItems: View[]): void;

    refresh(): void;
    refreshVisibleItems(): void;

    disableSwipe: boolean;
    disableAnimation: boolean;

    requestLayout(): void;

    _addChildFromBuilder(name: string, value: any): void;

    _onItemsChanged(oldValue: any, newValue: any);

    getChildView(index: number): View;
    getViewForItemAtIndex(index: number): View;
}
