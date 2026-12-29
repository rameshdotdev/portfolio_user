import { useSoundSettings } from "@/providers/sound-provider";
import { useSoundFile } from "@/hooks/use-sound-file";
import { SOUND_FILES } from "@/lib/utils";
import { PiUserSwitch, PiUserSwitchFill } from "react-icons/pi";
import { useAppSelector } from "@/hooks/hooks";

function SwitchProfile({
  activeIndex,
  onClick,
}: {
  activeIndex: 0 | 1;
  onClick: () => void;
}) {
  const Icon = activeIndex === 0 ? PiUserSwitch : PiUserSwitchFill;
  const nextName = useAppSelector(
    (state) => state.hero.characters?.[activeIndex === 0 ? 1 : 0]?.name,
  );
  const label = nextName ? `Switch to ${nextName}` : "Switch profile";
  const { play } = useSoundFile({
    volume: 0.7,
    enabled: useSoundSettings().enabled,
    sounds: SOUND_FILES,
  });
  return (
    <button
      onClick={() => {
        onClick();
        play("glitch");
      }}
      className="relative col-start-2 row-start-1 grid size-4 place-items-center cursor-pointer rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring after:absolute after:-inset-3 "
      aria-label={label}
      title={label}
      data-ignore-button="true"
    >
      <Icon aria-hidden="true" className="size-4 sm:size-5" />
    </button>
  );
}

export default SwitchProfile;
