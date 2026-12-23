import { createFileRoute } from '@tanstack/react-router';
import { Settings } from '@/features/pico/settings';
export const Route=createFileRoute('/settings')({
 validateSearch:(s:Record<string,unknown>)=>({group:String(s['group']??'')}),
 head:()=>({meta:[{title:'Your preferences — Pico'},{name:'description',content:'Make the Pico frontend demo comfortable with grouped learning, reader and accessibility preferences.'},{property:'og:title',content:'Your preferences — Pico'},{property:'og:description',content:'Your journey, your way.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:Screen,
});
function Screen(){const s=Route.useSearch(),navigate=Route.useNavigate();return <Settings group={s.group} onGroup={group=>navigate({search:{group}})}/>;}
