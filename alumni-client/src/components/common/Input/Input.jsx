import { useId } from "react";
import { Input as UIInput } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function Input({
  type = "text",
  placeholder = "enter your input here",
  value,
  name,
  onChange,
  onClick,
  label,
}) {
  const id = useId();
  return (
    <div className="mx-4 grid gap-2">
      {label && <Label htmlFor={id}>{label}</Label>}
      <UIInput
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        name={name}
        onChange={onChange}
        onClick={onClick}
        className="h-11 rounded-full px-4 bg-muted dark:bg-gray-900"
      />
    </div>
  );
}

export default Input;
