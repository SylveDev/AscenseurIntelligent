// Redesigned App.jsx — Clean Modern UI with Glass & Rounded Navigation
import { useState } from "react";
import {
  Bell,
  Settings,
  Menu,
  X,
  Home,
  ArrowUpDown,
  MapPin,
  AlarmCheck,
} from "lucide-react";

// Pages
import CallElevator from "./components/callElevator";
import SelectFloor from "./components/selectFloor";
import ElevatorPosition from "./components/elevatorPosition";
import ArrivalNotifications from "./components/arrivalNotifications";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [page, setPage] = useState("Dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigateTo = (pageName) => {
    setPage(pageName);
    setMobileMenuOpen(false);
  };

  const renderPage = () => {
    switch (page) {
      case "Dashboard":
        return (
          <Dashboard
            onCallElevator={() => navigateTo("callElevator")} 
            onSelectFloor={() => navigateTo("selectFloor")} 
            onTrackPosition={() => navigateTo("elevatorPosition")} 
            onArrivalNotifications={() => navigateTo("arrivalNotifications")} 
          />
        );
      case "callElevator":
        return <CallElevator />;
      case "selectFloor":
        return <SelectFloor />;
      case "elevatorPosition":
        return <ElevatorPosition />;
      case "arrivalNotifications":
        return <ArrivalNotifications />;
      case "settings":
        return <div className="p-6 text-gray-700 text-lg">Settings page…</div>;
      default:
        return <Dashboard />;
    }
  };

  const navItems = [
    { id: "Dashboard", label: "Dashboard", icon: Home },
    { id: "callElevator", label: "Appeler l'ascenseur", icon: ArrowUpDown },
    { id: "selectFloor", label: "Sélectionner un étage", icon: MapPin },
    { id: "elevatorPosition", label: "Position", icon: ArrowUpDown },
    { id: "arrivalNotifications", label: "Notifications", icon: AlarmCheck },
  ];

  return (
    <div className="min-h-screen backdrop-blur-sm bg-gradient-to-br from-gray-100 to-gray-200 flex flex-col">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* DESKTOP NAV */}
            <nav className="hidden md:flex items-center gap-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = page === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => navigateTo(item.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 shadow-sm
                      ${
                        active
                          ? "bg-blue-600 text-white shadow-md scale-105"
                          : "bg-white/60 text-gray-700 hover:bg-white hover:shadow"
                      }
                    `}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* RIGHT ICONS */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigateTo("settings")}
                className={`p-2 rounded-xl transition-all shadow-sm
                  ${
                    page === "settings"
                      ? "bg-blue-600 text-white shadow-md"
                      : "bg-white/60 text-gray-700 hover:bg-white hover:shadow"
                  }
                `}
              >
                <Settings size={20} />
              </button>

              <button
                className="md:hidden p-2 rounded-xl bg-white/60 hover:bg-white shadow-sm"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE MENU */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white/80 backdrop-blur-xl border-t border-gray-200 p-4 flex flex-col gap-3 animate-fadein shadow-sm">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`flex items-center gap-3 p-3 rounded-xl text-sm transition-all shadow-sm
                    ${
                      active
                        ? "bg-blue-600 text-white shadow-md"
                        : "bg-white/60 text-gray-700 hover:bg-white hover:shadow"
                    }
                  `}
                >
                  <Icon size={20} /> {item.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* CONTENT */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-1 animate-fadein">
        <div className="bg-white/70 backdrop-blur-xl shadow-xl rounded-2xl p-6 min-h-[500px]">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}