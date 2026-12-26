export function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Returns copies of the questions with their answers in random order, so the
// correct one is not always first. Call it inside useMemo: the order must stay
// fixed while a question is on screen.
export function shuffleAnswers<K extends string, Q extends { [P in K]?: readonly unknown[] }>(
  questions: readonly Q[],
  key: K,
): Q[] {
  return questions.map((q) => {
    const answers = q[key];
    return answers ? { ...q, [key]: shuffle(answers) } : q;
  });
}
