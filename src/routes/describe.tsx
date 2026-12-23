import { createFileRoute } from '@tanstack/react-router';
import { Describe } from '@/features/pico/practice';
export const Route = createFileRoute('/describe')({
 
 head: () => ({meta:[{title:'Describe studio — Pico'},{name:'description',content:'Pico Spanish learning frontend prototype: describe studio. Sample content and interactions, not the native Android app.'},{property:'og:title',content:'Describe studio — Pico'},{property:'og:description',content:'Explore a friendly Spanish learning frontend demo.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component: Screen,
});
function Screen() {return <Describe/>;}
