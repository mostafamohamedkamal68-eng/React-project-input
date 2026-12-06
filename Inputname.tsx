import type {
  Dispatch,
  HTMLInputTypeAttribute,
  SetStateAction,
} from "react";

// Shared controlled input used by the reusable form components.
// Keep the controlled input props typed and reusable.
interface InputnameProps {
  state: string;
  setState: Dispatch<SetStateAction<string>>;
  name: string;
  type?: HTMLInputTypeAttribute;
}

// Render a label and a controlled input linked to the provided state.
export default function Inputname({
  state,
  setState,
  name,
  type = "text",
}: InputnameProps) {
  return (
    <label className="flex gap-2">
      {name}
      <input
        value={state}
        onChange={(event) => setState(event.target.value)}
        type={type}
        className="border-2"
      />
    </label>
  );
}