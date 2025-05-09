import { User } from "@bicomsystems/bicom-sdk";

interface ArchivedUserProps {
  archivedUser: User;
}

function ArchivedUserComponent(props: ArchivedUserProps) {
  return (
    <div>
      <div>{props.archivedUser.name}</div>
      <div>User id: {props.archivedUser.userId}</div>
    </div>
  );
}

export default ArchivedUserComponent;
