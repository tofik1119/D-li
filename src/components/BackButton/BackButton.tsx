import BackIcon from "@/assets/icons/icon 24=back.svg"
import CancelIcon from "@/assets/icons/icon 24=cancel.svg"
import {useNavigate} from "react-router";

type BackButtonProps = {
  ButtonStyle: "back" | "cancel";
}

export function BackButton({ButtonStyle}: BackButtonProps) {
  const navigate = useNavigate()

  return (
    <button onClick={() => navigate(-1)}>
      <img
        src={ButtonStyle === "back" ? BackIcon : CancelIcon}
        alt=""
      />
    </button>
  )
}