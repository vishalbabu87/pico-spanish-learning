import { createFileRoute } from '@tanstack/react-router';
import { PassagePractice } from '@/features/pico/practice';
export const Route = createFileRoute('/passage-practice')({
 
 head: () => ({meta:[{title:'Passage reflection — Pico'},{name:'description',content:'Pico Spanish learning frontend prototype: passage reflection. Sample content and interactions, not the native Android app.'},{property:'og:title',content:'Passage reflection — Pico'},{property:'og:description',content:'Explore a friendly Spanish learning frontend demo.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component: Screen,
});
function Screen() {return <PassagePractice/>;}
