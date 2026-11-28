/** „1 място“, „2 места“ */
export function placesLabel(n: number): string {
  return `${n} ${n === 1 ? 'място' : 'места'}`;
}
