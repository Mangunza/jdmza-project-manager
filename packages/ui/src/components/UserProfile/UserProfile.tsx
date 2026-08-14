import styles from "./UserProfile.module.css";

import ProfileName from "../ProfileName";
import Follow from "../Follow/Follow";

export interface UserProfileProps {
  name: string;
  profession: string;
  image?: string;
  onFollow: () => void;
}

export default function UserProfile({
  name,
  profession,
  image,
  onFollow,
}: UserProfileProps) {
  return (
    <div className={styles.container}>
      <img
        className={styles.image}
        src={
          image ??
          "https://cdn-icons-png.flaticon.com/512/219/219983.png"
        }
        alt={name}
      />

      <ProfileName name={name} />

      <p className={styles.profession}>
        {profession}
      </p>

      <Follow handleFollow={onFollow} />
    </div>
  );
}