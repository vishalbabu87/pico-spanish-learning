import { createFileRoute } from '@tanstack/react-router';
import { Talk } from '@/features/pico/practice';
export const Route = createFileRoute('/talk')({
 
 head: () => ({meta:[{title:'Conversations — Pico'},{name:'description',content:'Pico Spanish learning frontend prototype: conversations. Sample content and interactions, not the native Android app.'},{property:'og:title',content:'Conversations — Pico'},{property:'og:description',content:'Explore a friendly Spanish learning frontend demo.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component: Screen,
});
function Screen() {return <Talk/>;}
