import { useId } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

function Toggle({ isChecked, setIsChecked }) {
  const id = useId();
  return (
    <div className="inline-flex items-center gap-3">
      <Label htmlFor={id} className="text-muted-foreground cursor-pointer">
        {isChecked ? "online" : "all"}
      </Label>
      <Switch id={id} checked={isChecked} onCheckedChange={setIsChecked} />
    </div>
  );
}

export default Toggle;
