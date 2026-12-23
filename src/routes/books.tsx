import { createFileRoute } from '@tanstack/react-router';
import { Books } from '@/features/pico/books';
export const Route = createFileRoute('/books')({
 
 head: () => ({meta:[{title:'Stories library — Pico'},{name:'description',content:'Pico Spanish learning frontend prototype: stories library. Sample content and interactions, not the native Android app.'},{property:'og:title',content:'Stories library — Pico'},{property:'og:description',content:'Explore a friendly Spanish learning frontend demo.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component: Screen,
});
function Screen() {return <Books/>;}
