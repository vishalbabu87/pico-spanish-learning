import { createFileRoute } from '@tanstack/react-router';
import { Conversation } from '@/features/pico/practice';
export const Route = createFileRoute('/conversation')({
 validateSearch: (s: Record<string, unknown>) => ({ scenario: String(s["scenario"] ?? "cafe") }),
 head: () => ({meta:[{title:'Speaking practice — Pico'},{name:'description',content:'Pico Spanish learning frontend prototype: speaking practice. Sample content and interactions, not the native Android app.'},{property:'og:title',content:'Speaking practice — Pico'},{property:'og:description',content:'Explore a friendly Spanish learning frontend demo.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component: Screen,
});
function Screen() {return <Conversation scenario={Route.useSearch().scenario}/>;}
