export default function Countdown({ label, target, now }) {
  const totalSeconds = Math.max(0, Math.floor((target - now) / 1000))

  const units = [
    ['Days', Math.floor(totalSeconds / 86400)],
    ['Hrs', Math.floor((totalSeconds % 86400) / 3600)],
    ['Min', Math.floor((totalSeconds % 3600) / 60)],
    ['Sec', totalSeconds % 60],
  ]

  return (
    <section className="countdown" role="timer">
      <p className="countdown__label">{label}</p>
      <div className="countdown__units">
        {units.map(([name, value]) => (
          <div key={name} className="countdown__unit">
            <span className="countdown__value">
              {String(value).padStart(2, '0')}
            </span>
            <span className="countdown__name">{name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
