/** Oblik reči uz broj: 1 dan, 2 dana, 5 dana; 1 sat, 3 sata, 5 sati. */
export function uzBroj(n: number, jedan: string, dva: string, pet: string) {
  if (n % 100 > 10 && n % 100 < 15) return pet
  if (n % 10 === 1) return jedan
  return n % 10 > 1 && n % 10 < 5 ? dva : pet
}
