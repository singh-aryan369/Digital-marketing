export default function SectionHeading({ eyebrow, title, action, center = true }) {
  return (
    <div className={`mb-10 flex flex-col ${center ? 'items-center text-center' : ''} sm:flex-row sm:items-end sm:justify-between gap-3`}>
      <div className={center ? 'mx-auto sm:mx-0 sm:flex-1 sm:text-center' : ''}>
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h2 className="font-serif text-4xl sm:text-5xl text-primary">{title}</h2>
      </div>
      {action && <div className="sm:absolute sm:right-12">{action}</div>}
    </div>
  )
}
