import { createFileRoute } from '@tanstack/react-router';
import { Reader } from '@/features/pico/reader';
export const Route = createFileRoute('/reader')({
 validateSearch: (s: Record<string, unknown>) => ({ id: String(s["id"] ?? "casa"), kind: String(s["kind"] ?? "book") }),
 head: () => ({meta:[{title:'Bilingual reader — Pico'},{name:'description',content:'Pico Spanish learning frontend prototype: bilingual reader. Sample content and interactions, not the native Android app.'},{property:'og:title',content:'Bilingual reader — Pico'},{property:'og:description',content:'Explore a friendly Spanish learning frontend demo.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component: Screen,
});
function Screen() {return <Reader {...Route.useSearch()}/>;}
