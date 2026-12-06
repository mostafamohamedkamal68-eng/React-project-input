import axios from "axios";
import { useQuery } from "@tanstack/react-query";

// Only the user ID and name are needed for this demonstration.
interface User {
  id: number;
  name: string;
}

// Request the sample users and return the response data to React Query.
async function getUsers(): Promise<User[]> {
  const response = await axios.get<User[]>(
    "https://jsonplaceholder.typicode.com/users"
  );
  return response.data;
}

export default function Query() {
  // React Query manages the request state and caches this result for five minutes.
  // The users key identifies this cached result for React Query.
  const { data, isLoading, error } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
    staleTime: 1000 * 60 * 5, // Reuse the data as fresh for five minutes.
  });

  // Show a visible loading indicator while the first users request is in progress.
  if (isLoading) {
    return (
      <div
        className="flex items-center justify-center gap-3 py-4"
        role="status"
        aria-live="polite"
      >
        <span
          className="h-6 w-6 animate-spin rounded-full border-4 border-blue-200 border-t-blue-700"
          aria-hidden="true"
        />
        <span>Loading users...</span>
      </div>
    );
  }
  if (error) return <h2>{error.message}</h2>;

  return (
    <div>
      {/* Render one heading for each user returned by the API. */}
      {data?.map((user) => (
        <h2 key={user.id}>{user.name}</h2>
      ))}
    </div>
  );
}
