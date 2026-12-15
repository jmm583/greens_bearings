type Props = { left: string; right?: string };
export default function SectionHeading({ left, right }: Props) {
  return <div className="section-heading"><span>{left}</span>{right && <span>{right}</span>}</div>;
}