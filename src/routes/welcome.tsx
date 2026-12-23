import { createFileRoute } from '@tanstack/react-router';
import { Welcome } from '@/features/pico/settings';
export const Route = createFileRoute('/welcome')({
 
 head: () => ({meta:[{title:'Welcome — Pico'},{name:'description',content:'Pico Spanish learning frontend prototype: welcome. Sample content and interactions, not the native Android app.'},{property:'og:title',content:'Welcome — Pico'},{property:'og:description',content:'Explore a friendly Spanish learning frontend demo.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component: Screen,
});
function Screen() {return <Welcome/>;}
