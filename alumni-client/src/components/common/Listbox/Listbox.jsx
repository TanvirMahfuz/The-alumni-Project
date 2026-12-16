import { useState } from "react";
import { profileIcon, ChevronDownIcon, companyIcon } from "../../../assets/icons";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const options = [
  { id: 1, name: "user", icon: profileIcon },
  { id: 2, name: "company", icon: companyIcon },
];

export default function ListBox() {
  const [selectedOption, setSelectedOption] = useState(options[0]);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" size="sm" className="gap-1">
          {selectedOption.icon} <span>{ChevronDownIcon}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        {options.map((option) => (
          <DropdownMenuItem key={option.id} onSelect={() => setSelectedOption(option)}>
            {option.icon}
            <span className="capitalize">{option.name}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
