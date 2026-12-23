import { createFileRoute } from '@tanstack/react-router';
import { Onboarding } from '@/features/pico/settings';
export const Route = createFileRoute('/onboarding')({
 
 head: () => ({meta:[{title:'Your first steps — Pico'},{name:'description',content:'Pico Spanish learning frontend prototype: your first steps. Sample content and interactions, not the native Android app.'},{property:'og:title',content:'Your first steps — Pico'},{property:'og:description',content:'Explore a friendly Spanish learning frontend demo.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component: Screen,
});
function Screen() {return <Onboarding/>;}
