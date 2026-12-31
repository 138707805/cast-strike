// 지금 카메라가 어디를 비추는지 정하는 순수 규칙. 3D 연출은 view/camera-director.ts가 맡는다.
export type View = 'title' | 'surface' | 'underwater' | 'showcase';
export type Screen = 'title' | 'spots' | 'fishing' | 'dex' | 'shop';
export type Modal = 'result' | 'reset' | 'dexfish';

export const VIEWS: readonly View[] = ['title', 'surface', 'underwater', 'showcase'];

export function viewOf(screen: Screen, modal: Modal | null, under: boolean): View {
  if (modal === 'result' || modal === 'dexfish') return 'showcase';
  if (screen !== 'fishing') return 'title';
  return under ? 'underwater' : 'surface';
}
