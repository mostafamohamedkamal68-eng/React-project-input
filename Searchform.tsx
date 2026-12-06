// App uses this reusable search field to filter the contact list.
interface SearchformProps {
  onSearch: (query: string) => void;
}

// Reusable search input that sends its text to the parent.
export default function Searchform({ onSearch }: SearchformProps) {
  return (
    <label className="flex gap-2 text-lg w-1/2 my-2">
      search by number, name, or phone
      {/* Send each typed value upward so the contact list can be filtered. */}
      <input type="search"
        onChange={(event) => onSearch(event.target.value)}
        className="border-2"
      />
    </label>
  );
}