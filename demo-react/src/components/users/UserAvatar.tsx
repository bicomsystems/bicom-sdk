import { StatusIcon } from "@bicomsystems/bicom-sdk";
import { Avatar } from "primereact/avatar";
import { Badge } from "primereact/badge";
import { useEffect, useState } from "react";
import "./UserAvatar.css";

interface UserAvatarProps {
  avatar?: string;
  presenceStatusIcon?: StatusIcon;
  downloadAvatar: (avatar: string) => Promise<string>;
  shape?: "square" | "circle" | undefined;
  size?: "normal" | "large" | "xlarge" | undefined;
}

function UserAvatar(props: UserAvatarProps) {
  const [avatarImage, setAvatarImage] = useState<string>("");

  let badgeSeverity:
    | "success"
    | "info"
    | "warning"
    | "danger"
    | "secondary"
    | "contrast"
    | null
    | undefined = undefined;

  switch (props.presenceStatusIcon) {
    case StatusIcon.AVAILABLE: {
      badgeSeverity = "success";
      break;
    }
    case StatusIcon.BUSY: {
      badgeSeverity = "danger";
      break;
    }
    case StatusIcon.DND: {
      badgeSeverity = "danger";
      break;
    }
    case StatusIcon.AWAY: {
      badgeSeverity = "warning";
      break;
    }
    case StatusIcon.OFFLINE: {
      badgeSeverity = "secondary";
      break;
    }
    case StatusIcon.ON_CALL: {
      badgeSeverity = "contrast";
      break;
    }
  }

  useEffect(() => {
    if (!props.avatar) {
      return;
    }
    props.downloadAvatar(props.avatar).then((imageUri) => {
      setAvatarImage(imageUri);
    });
  }, [props.avatar]);

  return (
    <div>
      {avatarImage ? (
        <Avatar
          image={avatarImage}
          shape={props.shape}
          size={props.size}
          className="p-overlay-badge avatar"
        >
          {badgeSeverity && <Badge severity={badgeSeverity} />}
        </Avatar>
      ) : (
        <Avatar
          icon="pi pi-user"
          shape={props.shape}
          size={props.size}
          className="p-overlay-badge avatar"
        >
          {badgeSeverity && <Badge severity={badgeSeverity} />}
        </Avatar>
      )}
    </div>
  );
}

export default UserAvatar;
