interface FollowProps {
  handleFollow: () => void;
}

function Follow({ handleFollow }: FollowProps) {
  return (
    <button type="button" onClick={handleFollow}>
      Seguir
    </button>
  );
}

export default Follow;