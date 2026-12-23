import { createFileRoute } from '@tanstack/react-router';
import { Lesson } from '@/features/pico/learn';
export const Route = createFileRoute('/lesson')({
 validateSearch: (s: Record<string, unknown>) => ({ node: Math.max(0, Number(s["node"] ?? 1)), lesson: Math.max(0, Number(s["lesson"] ?? 1)) }),
 head: () => ({meta:[{title:'Café lesson — Pico'},{name:'description',content:'Pico Spanish learning frontend prototype: café lesson. Sample content and interactions, not the native Android app.'},{property:'og:title',content:'Café lesson — Pico'},{property:'og:description',content:'Explore a friendly Spanish learning frontend demo.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component: Screen,
});
function Screen() {return <Lesson {...Route.useSearch()}/>;}
