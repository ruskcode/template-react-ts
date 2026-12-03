import { LastRequestStatus } from "./components/LastRequestStatus";
import { RequestPanel } from "./components/RequestPanel";

function App() {
  return (
    <main className="min-h-svh bg-gray-50 px-4 py-12">
      <div className="mx-auto flex max-w-[640px] flex-col gap-4">
        <RequestPanel />
        <LastRequestStatus />
      </div>
    </main>
  );
}

export default App;
