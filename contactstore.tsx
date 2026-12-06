import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import type { Contact, ContactFields } from "./types";

// Describe the contact data and actions that the shared store exposes.
interface ContactStore {
  contacts: Contact[];
  nextId: number;
  addContact: (fields: ContactFields) => void;
  updateContact: (id: number, fields: ContactFields) => void;
  deleteContact: (id: number) => void;
}

// Compose Immer for draft updates, persist for browser storage, and devtools for action tracking.
export const useContactStore = create<ContactStore>()(
  devtools(
    persist(
      immer((set) => ({
        // Start with one example contact and assign the next new contact ID.
        contacts: [{ id: 1, name: "eyad", phone: "12345" }],
        nextId: 2,

        // Add a contact with the next ID, then increment the counter.
        addContact: (fields) =>
 set((state)=>{state.contacts.push({ id: state.nextId, ...fields });state.nextId += 1;
          },
            undefined,
            "contact/add"
          ),

        // Find the requested contact and replace its editable fields.
        updateContact: (id, fields) =>
     set((state) => {const contact = state.contacts.find((item) => item.id === id);
            if (contact) {
              contact.name = fields.name;
              contact.phone = fields.phone;
            }
          },
            undefined,
            "contact/update"
          ),

        // Keep every contact except the one whose ID was selected.
        deleteContact: (id) =>
 set((state)=>{ state.contacts = state.contacts.filter((contact)=> contact.id !== id);
          },
            undefined,
            "contact/delete"
          ),
      })),
      // This key restores the contact list and next ID after a page refresh.
      { name: "contacts-storage" }
    ),
    { name: "Contacts" }
  )
);
