import styles from "./UserProfile.module.css";

import { colors, spacing } from "@jm/theme";
import { Follow, ProfileName } from "@jm/ui";

interface UserProfileProps {
  name: string;
  profession: string;
  image?: string;
  onFollow: () => void;
}

const DEFAULT_AVATAR =
  "https://cdn-icons-png.flaticon.com/512/219/219983.png";

export default function UserProfile({
  name,
  profession,
  image,
  onFollow,
}: UserProfileProps) {
  return (
    <div
      className={styles.container}
      style={{
        borderColor: colors.border,
        padding: spacing.lg,
      }}
    >
      <img
        className={styles.image}
        src={image ?? DEFAULT_AVATAR}
        alt={name}
      />

      <ProfileName name={name} />

      <p>{profession}</p>

      <Follow handleFollow={onFollow} />
    </div>
  );
}