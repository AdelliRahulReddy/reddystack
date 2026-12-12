import { test } from 'node:test';
import assert from 'node:assert/strict';
import { moderate, needsReview, screenText, sketchPNG } from './wallModeration.ts';
import { digest, recommended, uniqueUpdates } from './community.ts';

test('local checks distinguish constructive feedback from spam and risky submissions', () => {
  assert.equal(screenText('Ash','Smaller headers improved our page speed.'),'');
  assert.ok(screenText('A','Buy followers today'));
  assert.ok(screenText('F.u.c.k','hello'));
  assert.ok(screenText('Ash','foo foo foo foo'));
  assert.equal(needsReview('Admin','hello'),true);
  assert.equal(needsReview('Ash','https://example.com'),true);
  assert.equal(needsReview('Ash','The first test passed.'),false);
});

test('the verified stroke data becomes a PNG and missing image screening stays private', async () => {
  const png = sketchPNG([{ink:1,points:[0,0,400,240,210,45]}]);
  assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  assert.equal(png.readUInt32BE(16),400);
  assert.equal(png.readUInt32BE(20),240);
  assert.equal(await moderate('Joe','Clean note',null),'');
  assert.match(await moderate('Joe','Clean note',png),/unavailable/);
  for(const flagged of [false,true]) {
    let image = '';
    const reason = await moderate('Joe','My design',png,'test',async (_,opts) => {
      image = JSON.parse(String(opts?.body)).input[1].image_url.url;
      return Response.json({results:[{flagged}]});
    });
    assert.equal(image,'data:image/png;base64,'+png.toString('base64'));
    assert.equal(!!reason,flagged);
  }
  assert.match(await moderate('Joe','Sketch',png,'test',async()=>new Response(null,{status:503})),/unavailable/);
});

test('updates deduplicate across sources, respect age and rank similar saved topics',()=>{
  const a={source:'Google',link:'https://blog.google/x',date:500,title:'Launch'};
  const b={source:'GitHub',link:'https://github.blog/y',date:600,title:'New release'};
  const c={...a,title:'Model update',link:'https://blog.google/z',date:1};
  const rows=uniqueUpdates([a,b,c,{...a,link:a.link+'?ref=site'},{...b,title:'new release!',link:b.link+'2'}]);
  assert.deepEqual(rows,[b,a,c]);
  assert.deepEqual(digest(rows,86400100),[b,a]);
  assert.deepEqual(recommended(rows,[a]),[c,b]);
});
