export function ConfirmDialog({
  open,
  title,
  message,
  onCancel,
  onConfirm,
}: {
  open: boolean
  title: string
  message: string
  onCancel: () => void
  onConfirm: () => void
}) {
  if (!open) return null
  return (
    <div className="dialog-backdrop" role="presentation">
      <div className="card dialog" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
        <h3 id="confirm-title">{title}</h3>
        <p className="muted">{message}</p>
        <div className="flex">
          <button className="btn" type="button" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn pri" type="button" onClick={onConfirm}>
            Confirm
          </button>
        </div>
      </div>
    </div>
  )
}
