import styles from "./ProfileName.module.css";

export interface ProfileNameProps {
  name: string;
}

export default function ProfileName({
  name,
}: ProfileNameProps) {
  return (
    <h2 className={styles.name}>
      {name}
    </h2>
  );
}