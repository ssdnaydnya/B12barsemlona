export function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

export function formatStars(value: number) {
  return `${value.toFixed(1)} ★`;
}

export function remainingPositions(needed: Record<string, number | undefined>, confirmed: Record<string, number | undefined>) {
  return Object.entries(needed)
    .map(([position, amount]) => {
      const remaining = Math.max((amount ?? 0) - (confirmed[position] ?? 0), 0);
      return remaining > 0 ? `${position} ${remaining}` : null;
    })
    .filter(Boolean)
    .join(" • ");
}
