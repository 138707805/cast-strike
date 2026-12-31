import { describe, expect, test } from 'vitest';
import { FISH } from '../src/core/fish';
import { ANGLERS } from '../src/core/anglers';
import { FishRig, JOINTS, fishGeometry } from '../src/view/fish-rig';

describe.each(FISH.map((f) => [f.id, f] as const))('3D 물고기 %s', (_, f) => {
  const { body, fin } = fishGeometry(f);
  test('메시 좌표가 모두 유한하고 비어 있지 않다', () => {
    for (const g of [body, fin]) {
      expect(g.attributes.position!.count).toBeGreaterThan(40);
      for (const [name, a] of Object.entries(g.attributes)) expect(Array.from(a.array as Float32Array).every(Number.isFinite), name).toBe(true);
      const n = g.attributes.position!.count; for (const i of Array.from(g.index?.array ?? [])) expect(i).toBeLessThan(n);
    }
  });
  test('실루엣이 척추 전체를 덮는다', () => {
    body.computeBoundingBox(); const { min, max } = body.boundingBox!; // x는 코끝 0, 꼬리자루 1인 척추 위 비율이다
    expect(min.x).toBeLessThan(0.1); expect(max.x).toBeGreaterThan(0.75); expect(max.x - min.x).toBeLessThan(1.7);
    expect(max.y - min.y).toBeGreaterThan(0.05); expect(max.z - min.z).toBeGreaterThan(0.05);
  });
  test('헤엄치면 척추가 S자로 꿈틀거리고 얼리면 멈춘다', () => {
    const rig = new FishRig(f); const shape = () => rig.joints.map((j) => [j.x, j.y, j.z]);
    expect(rig.joints).toHaveLength(JOINTS);
    for (let i = 0; i < 30; i++) rig.swim(1 / 60);
    const a = shape(); for (let i = 0; i < 12; i++) rig.swim(1 / 60); const b = shape();
    expect(Math.max(...a.map((p, i) => Math.hypot(p[0]! - b[i]![0]!, p[1]! - b[i]![1]!, p[2]! - b[i]![2]!)))).toBeGreaterThan(f.body.len * 0.005); // 가오리는 몸통 대신 날개로 헤엄쳐 가장 작다
    for (let i = 0; i < 12; i++) rig.swim(1 / 60, { freq: 0 });
    const c = shape(); rig.swim(1 / 60, { freq: 0 }); shape().forEach((p, i) => p.forEach((v, k) => expect(v).toBeCloseTo(c[i]![k]!, 2)));
    rig.dispose();
  });
});

test('15종의 체형 값과 몸통 모양이 모두 다르다', () => {
  expect(FISH).toHaveLength(15);
  expect(new Set(FISH.map((f) => JSON.stringify(f.body))).size).toBe(15);
  expect(new Set(FISH.map((f) => { const g = fishGeometry(f); g.body.computeBoundingBox(); const { min, max } = g.body.boundingBox!; return [max.x - min.x, max.y - min.y, max.z - min.z].map((v) => v.toFixed(2)).join(); })).size).toBe(15);
});
test('물고기 한 마리는 휴대폰이 감당할 만큼 가볍다', () => {
  for (const f of FISH) { const g = fishGeometry(f); const tri = [g.body, g.fin].reduce((n, x) => n + (x.index?.count ?? x.attributes.position!.count) / 3, 0); expect(tri, f.id).toBeLessThan(16000); }
});
test('스킬 3종은 서로 다른 3D 연출을 갖는다', () => {
  expect(ANGLERS.map((a) => a.fx.kind)).toEqual(['vortex', 'crystal', 'bolt']);
  for (const { fx } of ANGLERS) { expect(fx.duration).toBeGreaterThan(1); expect(fx.shake).toBeGreaterThan(0); expect(fx.zoom).toBeGreaterThan(0); expect(fx.flash).toMatch(/^#[0-9a-f]{6}$/); }
});
