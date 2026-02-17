type Tab = 'work' | 'about' | 'experience' | 'blogs';

interface NavbarProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export default function Navbar({ activeTab, onTabChange }: NavbarProps) {
  const tabs: { id: Tab; label: string }[] = [
    { id: 'work', label: 'Work' },
    { id: 'about', label: 'About Us' },
    { id: 'experience', label: 'Experience' },
    { id: 'blogs', label: 'Blogs' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-gray-50 border-b-2 border-black">
      <div className="flex justify-center items-center gap-8 px-6 py-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={[
              'ui-button ui-button-sm',
              activeTab === tab.id ? 'ui-button-solid' : '',
            ].filter(Boolean).join(' ')}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
