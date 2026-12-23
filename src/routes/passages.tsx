import { createFileRoute } from '@tanstack/react-router';
import { Passages } from '@/features/pico/practice';
export const Route=createFileRoute('/passages')({
 validateSearch:(s:Record<string,unknown>)=>({topic:String(s['topic']??'All topics'),level:String(s['level']??'All levels')}),
 head:()=>({meta:[{title:'Daily passages — Pico'},{name:'description',content:'Prepare, read and reflect with short demo Spanish passages.'},{property:'og:title',content:'Daily passages — Pico'},{property:'og:description',content:'A small read. A fresh perspective.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:Screen,
});
function Screen(){const s=Route.useSearch(),navigate=Route.useNavigate();return <Passages {...s} onTopic={topic=>navigate({search:{...s,topic}})} onLevel={level=>navigate({search:{...s,level}})}/>;}
