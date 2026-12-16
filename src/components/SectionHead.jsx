import { FloralDivider } from './Ornaments'

export default function SectionHead({ title, subtitle }) {
  return (
    <header className="section-head" data-reveal>
      <FloralDivider className="section-divider" />
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-sub">{subtitle}</p>}
    </header>
  )
}
