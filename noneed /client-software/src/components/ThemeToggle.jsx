const ThemeToggle = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <button 
      onClick={() => setDarkMode(!darkMode)}
      className="p-2 rounded-full bg-[#E5E7EB] dark:bg-[#1E293B]"
    >
      {darkMode ? (
        <span className="material-icons-outlined text-yellow-300">brightness_5</span>
      ) : (
        <span className="material-icons-outlined text-[#374151]">brightness_2</span>
      )}
    </button>
  );
};