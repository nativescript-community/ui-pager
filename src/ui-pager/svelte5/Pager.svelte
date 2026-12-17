<!--
    A <pager> whose templates are snippets, typed from `items`:

    <Pager items={pages} itemTemplateSelector={(page) => (page.big ? 'big' : 'default')}>
        {#snippet children({ item, index })}<label text={item.name} />{/snippet}
        {#snippet template_big({ item })}<label text={item.name} />{/snippet}
    </Pager>

    `children` is the default template, `template_<key>` the template of that key (what `itemTemplateSelector`
    returns). Every other prop is an attribute of the pager (`ios:` / `android:` prefixes too), events are
    `onscroll`-style callbacks. `bind:element` gives the native element node.
-->
<script lang="ts" generics="Item, Key extends string = never, Native extends Pager = Pager">
    import type { ObservableArray } from '@nativescript/core';
    import type { NativeViewElementNode } from '@nativescript-community/svelte-native/dom';
    import { Template } from '@nativescript-community/svelte-native/components';
    import type { Snippet } from 'svelte';
    import type { Pager } from '..';

    interface Cell {
        item: Item;
        index: number;
    }
    type Attributes = svelteNative.JSX.MultiPlatform<svelteNative.JSX.PagerAttributes>;
    type Events = { [Name in keyof Attributes as Name extends `on:${infer Event}` ? `on${Event}` : never]: Attributes[Name] };
    type Plain = { [Name in keyof Attributes as Name extends `on:${string}` ? never : Name]: Attributes[Name] };
    type Props = Omit<Plain, 'items' | 'itemTemplateSelector'> &
        Events & {
            items: Item[] | ObservableArray<Item>;
            itemTemplateSelector?: (item: Item, index: number, items: Item[] | ObservableArray<Item>) => 'default' | Key;
            children?: Snippet<[Cell]>;
            element?: NativeViewElementNode<Native>;
        } & { [Name in `template_${Key}`]?: Snippet<[Cell]> };

    const TEMPLATE_PREFIX = 'template_';

    let { items, itemTemplateSelector, element = $bindable(), children: defaultTemplate, ...rest }: Props = $props();

    function isTemplate(key: string, value: unknown): value is Snippet<[Cell]> {
        return key.startsWith(TEMPLATE_PREFIX) && typeof value === 'function';
    }
    const templates = $derived(Object.entries(rest).filter((entry): entry is [string, Snippet<[Cell]>] => isTemplate(entry[0], entry[1])));
    const attributes = $derived(Object.fromEntries(Object.entries(rest).filter(([key, value]) => !isTemplate(key, value))));
</script>

<pager bind:this={element} {...attributes} {items} {itemTemplateSelector}>
    {#if defaultTemplate}
        <Template>
            {#snippet children(cell)}{@render defaultTemplate(cell)}{/snippet}
        </Template>
    {/if}
    {#each templates as [key, template] (key)}
        <Template key={key.slice(TEMPLATE_PREFIX.length)}>
            {#snippet children(cell)}{@render template(cell)}{/snippet}
        </Template>
    {/each}
</pager>
