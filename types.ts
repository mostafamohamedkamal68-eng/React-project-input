// A complete contact record stored by the app.
export interface Contact {
  id: number;
  name: string;
  phone: string;
}

// Form fields exclude the ID because the store assigns IDs automatically.
export type ContactFields = Pick<Contact, "name" | "phone">;