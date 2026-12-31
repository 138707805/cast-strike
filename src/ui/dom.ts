export const $ = <T extends Element = HTMLElement>(id: string) => document.getElementById(id) as unknown as T;
export const won = (n: number) => `${Math.round(n).toLocaleString('ko-KR')}G`;
// 같은 CSS 애니메이션을 처음부터 다시 재생한다
export function replay(el: Element, cls: string) { el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls); }
