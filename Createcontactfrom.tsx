import { useState, type FormEvent } from "react";
import Input from "./Input";
import type { ContactFields } from "./types";

interface CreatecontactfromProps {
  onAdd: (contact: ContactFields) => void;
}

export default function Createcontactfrom({ onAdd }: CreatecontactfromProps) {
  // Store the two new contact fields while the user fills out the form.
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  // Validate the values then send them to the parent store action.
  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    const contactName = name.trim();
    const contactPhone = phone.trim();
    if (!contactName || !contactPhone) return;

    onAdd({ name: contactName, phone: contactPhone });
    setName("");
    setPhone("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="my-2 flex w-1/2 flex-col items-center justify-center gap-4 border-2 text-lg"
    >
      <p className="font-semibold">new contact</p>
      <Input name="name" state={name} setState={setName} />
      <Input name="phone" state={phone} setState={setPhone} type="tel" />
      <button type="submit" className="w-20 border">
        add 
      </button>
    </form>
  );
}


