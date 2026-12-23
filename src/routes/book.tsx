import { createFileRoute } from '@tanstack/react-router';
import { Book } from '@/features/pico/books';
export const Route = createFileRoute('/book')({
 validateSearch: (s: Record<string, unknown>) => ({ id: String(s["id"] ?? "casa") }),
 head: () => ({meta:[{title:'Story overview — Pico'},{name:'description',content:'Pico Spanish learning frontend prototype: story overview. Sample content and interactions, not the native Android app.'},{property:'og:title',content:'Story overview — Pico'},{property:'og:description',content:'Explore a friendly Spanish learning frontend demo.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component: Screen,
});
function Screen() {return <Book id={Route.useSearch().id}/>;}
