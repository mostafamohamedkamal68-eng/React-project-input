import type {
  Dispatch,
   HTMLInputTypeAttribute,
  SetStateAction,
} from "react";
import Inputname from "./Inputname";

// Reusable input wrapper for passing a value and setter to Inputname.
// Define the value, setter, label, and optional HTML input type.
interface InputProps {
  state: string;
  setState: Dispatch<SetStateAction<string>>;
  name: string;
  type?: HTMLInputTypeAttribute;
}

// Forward the field settings to the shared controlled input component.
export default function Input({
  state,
  setState,
  name,
  type = "text",
}: InputProps) {
  return (
    <Inputname
      state={state}
      setState={setState}
      name={name}
      type={type}
    />
  );
}