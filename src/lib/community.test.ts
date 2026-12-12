import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parsePost, parseUpdates, digest, recommended } from './community.ts';

const post = { name:' Zee ', message:'Hello', topic:'Learning', drawing:[] };

test('accepts a note without drawing and stores only numeric sketch data', () => {
  assert.equal(parsePost(post)?.name, 'Zee');
  assert.equal(parsePost({...post,drawing:[{ink:1,points:[0,0,400,240],extra:'ignored'}]})?.drawing,
    '[{"ink":1,"points":[0,0,400,240]}]');
  assert.equal(parsePost({...post,message:'   '}),null);
  assert.equal(parsePost({...post,topic:'unknown'}),null);
});

test('rejects malformed coordinates, unknown ink and oversized drawings', () => {
  for (const points of [[0], [0,241], ['1',3], [0,-1], [2.1,4], new Array(4802).fill(1)]) {
    assert.equal(parsePost({...post,drawing:[{ink:0,points}]}),null);
  }
  assert.equal(parsePost({...post,drawing:[{ink:4,points:[0,0]}]}),null);
});

test('only displays dated updates from allowed publishers', () => {
  const rss = ['https://blog.google/post','https://blog.google.example/post','javascript:void(0)'].map(link =>
    `<item><title><![CDATA[A &amp; B]]></title><pubDate>Sat, 12 Dec 2026 00:00:00 GMT</pubDate><link>${link}</link></item>`).join('');
  const items = parseUpdates(rss,'Google',['blog.google']);
  assert.equal(items.length,1);
  assert.equal(items[0].title,'A & B');
});

test('daily briefing favours different sources and excludes old or future updates', () => {
  const time = 100000000;
  const story = (source:string, date:number) => ({source,date,link:source+date,title:source});
  const items = [story('Chrome',time+1),story('GitHub',time),story('GitHub',time-1),story('Google',time-2),story('Chrome',time-86400000)];
  assert.deepEqual(digest(items,time),[items[1],items[3],items[2]]);
});

test('recommendations prioritise related updates without repeating saved links', () => {
  const story = (source:string, date:number) => ({source,date,link:source+date,title:source});
  const items = [story('Chrome',3),story('Google',2),story('Google',1)];
  assert.deepEqual(recommended(items,[items[2]]),[items[1],items[0]]);
});
