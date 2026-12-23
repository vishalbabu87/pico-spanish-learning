import { describe,it,expect } from 'vitest';
import { nodes,initialProgress,isUnlocked,finishLesson,promptIndex } from './model';
describe('Pico curriculum rules',()=>{
 it('keeps the six exact populated nodes and 41 lessons, without node 04',()=>{expect(nodes.map(n=>[n.id,n.count])).toEqual([['01',5],['02',4],['03',4],['05',10],['06',14],['07',4]]);expect(nodes.reduce((s,n)=>s+n.count,0)).toBe(41);});
 it('locks future nodes until every prerequisite is complete',()=>{expect(isUnlocked(1,initialProgress)).toBe(true);expect(isUnlocked(2,initialProgress)).toBe(false);expect(isUnlocked(3,[5,4,0,0,0,0])).toBe(false);});
 it('finishing a lesson fills precisely one segment and increases unit count',()=>{const next=finishLesson(initialProgress,1);expect(next).toEqual([5,2,0,0,0,0]);expect(next.reduce((a,b)=>a+b,0)).toBe(7);});
 it('unlocks the next island after current island completion',()=>{const next=finishLesson([5,3,0,0,0,0],1);expect(next).toEqual([5,4,0,0,0,0]);expect(isUnlocked(2,next)).toBe(true);});
 it('does not complete locked lessons or exceed a node count',()=>{expect(finishLesson(initialProgress,2)).toEqual(initialProgress);expect(finishLesson(initialProgress,0)[0]).toBe(5);});
 it('keeps description prompt navigation inside first and last boundaries',()=>{expect(promptIndex(0,-1,4)).toBe(0);expect(promptIndex(3,1,4)).toBe(3);expect(promptIndex(1,1,4)).toBe(2);expect(promptIndex(1,-1,4)).toBe(0);});
});
