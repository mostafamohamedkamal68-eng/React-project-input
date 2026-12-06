import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useContactStore } from "./componant/contactstore";
import Contactlist from "./componant/Contactlist";
import Createcontactfrom from "./componant/Createcontactfrom";
import Searchform from "./componant/Searchform";
import type { Contact } from "./componant/types";

const contactsQueryKey = ["contacts"] as const;

export default function App() {
  // Read saved contact data and the actions used by the contact manager.
  const addContact = useContactStore((state) => state.addContact);
  const updateContact = useContactStore((state) => state.updateContact);
  const deleteContact = useContactStore((state) => state.deleteContact);
  const queryClient = useQueryClient();

  // Load saved contacts and keep the loading screen visible long enough to notice.
  const {
    data: contacts = [],
    isLoading,
    error,
  } = useQuery<Contact[]>({
    queryKey: contactsQueryKey,
    queryFn: async () => {
      await new Promise<void>((resolve) => window.setTimeout(resolve, 700));
      return useContactStore.getState().contacts;
    },
    staleTime: Infinity,
  });

  // Keep React Query in sync with contacts added edited or deleted in Zustand.
  useEffect(
    () =>
      useContactStore.subscribe((state) => {
        queryClient.setQueryData(contactsQueryKey, state.contacts);
      }),
    [queryClient],
  );

  // Keep search text local and filter contacts by number name or phone.
  const [searchText, setSearchText] = useState("");
  const normalizedSearch = searchText.trim().toLowerCase();
  const visibleContacts = contacts.filter((contact) =>
    (contact.id + " " + contact.name + " " + contact.phone)
      .toLowerCase()
      .includes(normalizedSearch),
  );

  if (isLoading) {
    return (
      <main
        className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center"
        role="status"
        aria-live="polite"
      >
        <span
          className="h-12 w-12 animate-spin rounded-full border-4 border-blue-200 border-t-blue-700"
          aria-hidden="true"
        />
        <h1 className="text-xl font-semibold">Loading contacts...</h1>
        <p>Please wait while your contact list is prepared.</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <p role="alert">Could not load contacts: {error.message}</p>
      </main>
    );
  }

  return (
    <main className="flex flex-col items-center gap-4 p-4 text-lg">
      {/* Add contact form uses the reusable input components. */}
      <Createcontactfrom onAdd={addContact} />

      {/* Searchform passes each typed value back to this screen. */}
      <Searchform onSearch={setSearchText} />

      {/* Show the saved contacts that match the search. */}
      <Contactlist
        contacts={visibleContacts}
        onUpdate={updateContact}
        onDelete={deleteContact}
      />
    </main>
  );
}

