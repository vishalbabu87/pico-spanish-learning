import { createFileRoute } from '@tanstack/react-router';
import { Learn } from '@/features/pico/learn';
export const Route = createFileRoute('/')({
 
 head: () => ({meta:[{title:'Your learning journey — Pico'},{name:'description',content:'Pico Spanish learning frontend prototype: your learning journey. Sample content and interactions, not the native Android app.'},{property:'og:title',content:'Your learning journey — Pico'},{property:'og:description',content:'Explore a friendly Spanish learning frontend demo.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component: Screen,
});
function Screen() {return <Learn/>;}
