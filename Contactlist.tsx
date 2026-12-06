import { useState, type FormEvent } from "react";
import Input from "./Input";
import type { Contact, ContactFields } from "./types";

interface ContactlistProps {
  contacts: Contact[];
  onUpdate: (id: number, changes: ContactFields) => void;
  onDelete: (id: number) => void;
}

interface ContactItemProps {
  contact: Contact;
  onUpdate: (changes: ContactFields) => void;
  onDelete: () => void;
}

export default function Contactlist({
  contacts,
  onUpdate,
  onDelete,
}: ContactlistProps) {
  return (
    <ul className="mx-auto mt-6 w-1/2">
      {/* Show an empty message or render each matching contact. */}
      {contacts.length === 0 ? (
        <li>no contacts found</li>
      ) : (
        contacts.map((contact) => (
          <ContactItem
            key={contact.id}
            contact={contact}
            onUpdate={(changes) => onUpdate(contact.id, changes)}
            onDelete={() => onDelete(contact.id)}
          />
        ))
      )}
    </ul>
  );
}

function ContactItem({ contact, onUpdate, onDelete }: ContactItemProps) {
  // Keep edit mode and draft values local to this contact row.
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(contact.name);
  const [phone, setPhone] = useState(contact.phone);

  // Validate the edited fields before sending them to the parent.
  function handleSave(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    const contactName = name.trim();
    const contactPhone = phone.trim();
    if (!contactName || !contactPhone) return;

    onUpdate({ name: contactName, phone: contactPhone });
    setIsEditing(false);
  }

  // Restore the saved values when the user cancels an edit.
  function cancelEdit(): void {
    setName(contact.name);
    setPhone(contact.phone);
    setIsEditing(false);
  }

  return (
    <li className="border-b py-2">
      {isEditing ? (
        <form onSubmit={handleSave} className="flex flex-col gap-3">
          <p>editing contact #{contact.id}</p>
          <Input name="name" state={name} setState={setName} />
          <Input name="phone" state={phone} setState={setPhone} type="tel" />
          <div className="flex gap-2">
            <button type="submit" className="border px-3">
              save
            </button>
            <button type="button" onClick={cancelEdit} className="border px-3">
              cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="flex items-center justify-between gap-4">
          <div>
            <p>name: {contact.name}</p>
            <p>phone: {contact.phone}</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setName(contact.name);
                setPhone(contact.phone);
                setIsEditing(true);
              }}
              className="border px-3"
            >
              edit
            </button>
            <button type="button" onClick={onDelete} className="border px-3">
              delete
            </button>
          </div>
        </div>
      )}
    </li>
  );
}

