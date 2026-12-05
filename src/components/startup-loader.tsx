export function StartupLoader({ pending = false }: { pending?: boolean }) {
  return (
    <div className={pending ? "startup-loader startup-pending" : "startup-loader"}
      role={pending ? "status" : undefined} aria-hidden={pending ? undefined : true}>
      <div className="loader-paper" aria-hidden="true">
        <span className="loader-paper-title">LA VOZ</span>
        <span className="loader-paper-photo" />
        <span className="loader-paper-lines" />
      </div>
      <p aria-hidden={pending ? true : undefined}>La Voz de <em>Vacas</em></p>
      <small>Preparando la edición</small>
      <span className="startup-track" aria-hidden="true" />
    </div>
  );
}
