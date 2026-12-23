export function StatusBadge({ value }: { value: string }) {
  const normalized = value.toUpperCase()
  const tone =
    ['ACTIVE', 'PUBLISHED', 'APPROVED', 'PAID', 'PRESENT', 'ONLINE', 'GIVEN'].includes(normalized)
      ? 'b-ok'
      : ['PENDING', 'PENDING_REVIEW', 'DRAFT', 'LATE', 'SYNC_LATE', 'DUE', 'OPEN'].includes(normalized)
        ? 'b-warn'
        : ['REJECTED', 'ABSENT', 'DEGRADED', 'HIGH'].includes(normalized)
          ? 'b-bad'
          : 'b-grey'
  return <span className={`badge ${tone}`}>{value.replaceAll('_', ' ')}</span>
}
