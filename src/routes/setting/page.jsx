import { useTheme } from "@/hooks/use-theme";

const SettingsPage = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex flex-col gap-y-4">
      <h1 className="title">Settings</h1>

      <div className="card max-w-md">
        <div className="card-body flex items-center justify-between">
          <p className="font-medium">Dark Mode</p>
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="rounded-lg border px-4 py-2"
          >
            {theme === "light" ? "Enable" : "Disable"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
