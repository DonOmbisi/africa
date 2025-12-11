"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AfricaMap from "./components/AfricaMap";
import GlobeAfrica from "./components/GlobeAfrica";
import CountryExplorer from "./components/CountryExplorer";
import LocationChat from "./components/LocationChat";
import Marketplace from "./components/Marketplace";
import SocialHub from "./components/SocialHub";
import BackgroundMusic from "./components/BackgroundMusic";
import {
  Compass,
  Gem,
  Globe2,
  Image as ImageIcon,
  Coins,
  MapIcon,
} from "lucide-react";
import Image from "next/image";

interface Country {
  id: string;
  name: string;
  cities: string[];
  description: string;
  population: string;
}

interface City {
  id: string;
  name: string;
  type: "city" | "village" | "town";
  onlineUsers: number;
}

type ViewState = "map" | "country" | "city" | "marketplace" | "social";

export default function Home() {
  const router = useRouter();
  const [currentView, setCurrentView] = useState<ViewState>("map");
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);

  const showBrandTitle =
    currentView !== "map" && !(currentView === "country" && !selectedCountry);

  const handleCountrySelect = (country: any) => {
    const formattedCountry: Country = {
      id: country.id,
      name: country.name,
      cities: country.cities,
      description: country.description,
      population: country.population,
    };
    setSelectedCountry(formattedCountry);
    setCurrentView("country");
  };

  const handleCitySelect = (city: any) => {
    const formattedCity: City = {
      id: city.id,
      name: city.name,
      type: city.type,
      onlineUsers: city.onlineUsers,
    };
    setSelectedCity(formattedCity);
    setCurrentView("city");
  };

  const handleBackToMap = () => {
    setCurrentView("map");
    setSelectedCountry(null);
    setSelectedCity(null);
  };

  const handleBackToCountry = () => {
    setCurrentView("country");
    setSelectedCity(null);
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case "map":
        return (
          <div className="absolute inset-0 w-full h-full">
            <GlobeAfrica />
          </div>
        );

      case "country":
        return selectedCountry ? (
          <CountryExplorer
            country={selectedCountry}
            onBack={handleBackToMap}
            onCitySelect={handleCitySelect}
          />
        ) : (
          <AfricaMap onCountrySelect={handleCountrySelect} />
        );

      case "city":
        return selectedCity ? (
          <LocationChat city={selectedCity} onBack={handleBackToCountry} />
        ) : (
          <AfricaMap onCountrySelect={handleCountrySelect} />
        );

      case "marketplace":
        return <Marketplace />;

      case "social":
        return <SocialHub />;

      default:
        return <AfricaMap onCountrySelect={handleCountrySelect} />;
    }
  };

  return (
    <div
      className={`relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#020617] via-[#111827] to-[#3b2715] african-pattern`}
      style={{ touchAction: "none" }}
    >
      {/* Subtle radial spotlight behind content for depth */}
      <div
        aria-hidden
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 15% 15%, rgba(251,191,36,0.16) 0, transparent 55%)," +
            "radial-gradient(circle at 80% 70%, rgba(34,197,94,0.14) 0, transparent 55%)",
        }}
      />
      {/* Brand Title */}
      {showBrandTitle && (
        <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-40 text-center animate-fade-in-up">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl bg-gradient-to-r from-amber-200 via-orange-200 to-rose-200 bg-clip-text text-transparent text-shadow-dark">
            SafariVerse
          </h1>
        </div>
      )}

      {/* Decorative Animal Globe - Only show on map view */}
      {currentView === "map" && (
        <div className="pointer-events-none absolute top-4 left-4 z-30 opacity-90 hover:opacity-100 transition-opacity duration-300">
          <div className="relative w-36 h-36 sm:w-40 sm:h-40 md:w-48 md:h-48 glass-effect-dark rounded-full shadow-xl animate-float">
            <Image
              src="/Gemini_Generated_Image_l2zkqal2zkqal2zk Background Removed.png"
              alt="African Wildlife Globe"
              fill
              sizes="(max-width: 640px) 144px, (max-width: 768px) 160px, 192px"
              className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
              priority
            />
            {/* Subtle glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400/25 via-orange-500/25 to-emerald-400/25 rounded-full blur-2xl -z-10 animate-pulse"></div>
            {/* Floating particles effect */}
            <div className="absolute -top-2 -right-2 w-2 h-2 bg-amber-300 rounded-full opacity-70 animate-bounce"></div>
            <div
              className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-orange-300 rounded-full opacity-60 animate-bounce"
              style={{ animationDelay: "0.5s" }}
            ></div>
            <div
              className="absolute top-1/2 -right-3 w-1 h-1 bg-emerald-300 rounded-full opacity-60 animate-bounce"
              style={{ animationDelay: "1s" }}
            ></div>
          </div>
        </div>
      )}
      {/* Main Content */}
      {renderCurrentView()}

      {/* Navigation Menu - Only show on map view */}
      {currentView === "map" && (
        <div className="absolute bottom-6 right-6 z-20 glass-effect-dark border border-amber-500/40 text-orange-100 pointer-events-auto rounded-2xl shadow-2xl">
          <div className="flex flex-col gap-2 w-52 p-4">
            <button
              onClick={() => router.push("/game/nigeria")}
              className="w-full bg-gradient-to-r from-emerald-600 to-amber-500 text-white px-4 py-2 rounded-xl font-medium hover:from-emerald-500 hover:to-amber-400 transition-all duration-200 shadow-lg flex items-center justify-center gap-2"
              aria-label="Explore Safari Adventure"
            >
              <Compass className="w-5 h-5" />
              Explore Safari
            </button>
            <button
              onClick={() => router.push("/nft")}
              className="w-full bg-gradient-to-r from-amber-600 to-orange-500 text-white px-4 py-2 rounded-xl font-medium hover:from-amber-500 hover:to-orange-400 transition-all duration-200 shadow-lg flex items-center justify-center gap-2"
              aria-label="Open Marketplace"
            >
              <Gem className="w-5 h-5" />
              Marketplace NFT
            </button>
            <button
              onClick={() => router.push("/socialhub")}
              className="w-full bg-gradient-to-r from-amber-600 to-rose-500 text-white px-4 py-2 rounded-xl font-medium hover:from-amber-500 hover:to-rose-400 transition-all duration-200 shadow-lg flex items-center justify-center gap-2"
              aria-label="Open Global Social"
            >
              <Globe2 className="w-5 h-5" />
              Global Social
            </button>
            <button
              onClick={() => router.push("/gallery")}
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-500 text-white px-4 py-2 rounded-xl font-medium hover:from-emerald-500 hover:to-teal-400 transition-all duration-200 shadow-lg flex items-center justify-center gap-2"
              aria-label="Open Safari Gallery"
            >
              <ImageIcon className="w-5 h-5" />
              Safari Gallery
            </button>
            <button
              onClick={() => router.push("/social")}
              className="w-full bg-gradient-to-r from-slate-700 to-slate-500 text-white px-4 py-2 rounded-xl font-medium hover:from-slate-600 hover:to-slate-400 transition-all duration-200 shadow-lg flex items-center justify-center gap-2"
              aria-label="Open Hedera Playground"
            >
              <MapIcon className="w-5 h-5" />
              About
            </button>
          </div>
        </div>
      )}

      {/* Back to Map Button for marketplace and social */}
      {(currentView === "marketplace" || currentView === "social") && (
        <button
          onClick={() => setCurrentView("map")}
          className="absolute top-4 left-4 z-50 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2 rounded-lg font-medium hover:from-amber-600 hover:to-orange-600 transition-colors shadow-lg"
        >
          ← Back to Africa Map
        </button>
      )}

      {/* Background Music */}
      <BackgroundMusic />
    </div>
  );
}
