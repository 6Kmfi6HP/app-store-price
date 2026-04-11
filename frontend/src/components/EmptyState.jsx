function EmptyState({ title, message, action }) {
  return (
    <section className="empty-state">
      <h3>{title}</h3>
      <p className="subtle-text">{message}</p>
      {action ? <div className="inline-actions">{action}</div> : null}
    </section>
  )
}

export default EmptyState
