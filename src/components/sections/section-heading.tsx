import styles from "./section-heading.module.css";

type SectionHeadingProps = {
  index: string;
  title: string;
  titleId: string;
  lead?: string;
};

export function SectionHeading({
  index,
  title,
  titleId,
  lead,
}: SectionHeadingProps) {
  return (
    <div className={styles.heading}>
      <p className={styles.index}>{index}</p>
      <div>
        <h2 id={titleId}>{title}</h2>
        {lead ? <p className={styles.lead}>{lead}</p> : null}
      </div>
    </div>
  );
}
