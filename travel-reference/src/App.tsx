import FloatingAIAssistant from "./components/FloatingAIAssistant";
import { useEffect, useState } from "react";
import AIMissionControl from "./components/AIMissionControl";
import AIThinking from "./components/AIThinking";
import TripCard from "./components/TripCard";
import AILoading from "./components/AILoading";
import MyTrips from "./components/MyTrips";
import { supabase } from './lib/supabase';
import AITripCards from "./components/AITripCards";
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SearchWidget } from "./components/SearchWidget";
import { GuaranteeBar } from './components/GuaranteeBar';
import { PopularPackages } from './components/PopularPackages';
import { PricingDetails } from './components/PricingDetails';
import { HowToBook } from './components/HowToBook';
import { FooterStats } from './components/FooterStats';
import { BookingModal } from './components/BookingModal';
import { AuthModal } from './components/AuthModal';
import { PayScannerModal } from './components/PayScannerModal';
import { ExpenseTrackerModal } from './components/ExpenseTrackerModal';
import { PhotoGalleryModal } from './components/PhotoGalleryModal';
import { POPULAR_PACKAGES } from './data/mockData';
import { TravelPackage, PricingPlan, SearchState } from './types';
import { CheckCircle2, X } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('explore');
  const [user, setUser] = useState<any>(null);
  const [walletBalance, setWalletBalance] = useState(0);
  console.log("Wallet Balance:", walletBalance);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isPayOpen, setIsPayOpen] = useState(false);
  const [isExpenseOpen, setIsExpenseOpen] = useState(false);
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);


  const [selectedPackage, setSelectedPackage] = useState<TravelPackage | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [aiTrips, setAiTrips] = useState<any[]>([]);
  const [loadingAI, setLoadingAI] = useState(false);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);

    if (sectionId === "pay") {
      setIsPayOpen(true);
    }

    if (sectionId === "expense") {
      setIsExpenseOpen(true);
    }

    if (sectionId === "photo") {
      setIsPhotoOpen(true);
    }
  };

  const handleSearchSubmit = async (searchState: SearchState) => {

    try {

      setLoadingAI(true);
      const weatherResponse = await fetch(


        `http://localhost:5000/api/weather?city=${encodeURIComponent(searchState.destination + ", India")}`

      );
      const routeResponse = await fetch(

        `http://localhost:5000/api/route?start=${encodeURIComponent(
          searchState.startingPoint
        )}&destination=${encodeURIComponent(searchState.destination)}`

      );

      const routeData = await routeResponse.json();

      const weatherData = await weatherResponse.json();
      setAiTrips([]);

      const prompt = `
You are an AI Travel Planner.

Destination: ${searchState.destination}

Starting From: ${searchState.startingPoint}

Budget: ₹${searchState.budget}

Travelers: ${searchState.travelers}

Duration: ${searchState.duration} Days

Travel Style: ${searchState.travelStyle}

Generate:

1. Budget Route
2. Comfortable Route
3. Luxury Route

Include:

Transport

Hotel

Food

Places to Visit

Estimated Cost

Weather

Day Wise Plan
`;

      const response = await fetch(
        "http://localhost:5000/api/plan-trip",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            prompt,
          }),
        }
      );

      const data = await response.json();
      console.log("API Response:", data);
      console.log("Weather:", weatherData);
      console.log("Route:", routeData);
      if (data.success && weatherData.success) {

        data.trips = data.trips.map((trip: any) => ({

          ...trip,

          weather: `${weatherData.weather.temperature}°C • ${weatherData.weather.weather}`,

          weatherIcon: weatherData.weather.icon

        }));

      }

      if (data.success && weatherData.success) {
        console.log("Reached mapping");


        const tripsWithExtras = data.trips.map((trip: any) => ({

          ...trip,

          weather: weatherData.success
            ? `${weatherData.weather.temperature}°C • ${weatherData.weather.weather}`
            : "Unavailable",

          weatherIcon: weatherData.success
            ? weatherData.weather.icon
            : "",

          distance: routeData.success
            ? `${routeData.route.distance} km`
            : "--",

          travelTime: routeData.success
            ? `${Math.floor(routeData.route.duration / 60)} hr ${routeData.route.duration % 60
            } min`
            : "--"

        }));
        console.log("Trips =>", tripsWithExtras);

        setAiTrips(tripsWithExtras);

        showToast("🤖 AI Trip Generated!");

      }

    } catch (err) {

      console.log(err);

      showToast("Server Error");

    } finally {

      setLoadingAI(false);

    }

  };
  const handleSelectPackage = (pkg: TravelPackage) => {
    setSelectedPackage(pkg);
    setSelectedPlan(null);
    setIsBookingOpen(true);
  };

  const handleSelectPlan = (plan: PricingPlan) => {
    setSelectedPlan(plan);
    setSelectedPackage(null);
    setIsBookingOpen(true);
  };

  const handleExploreClick = () => {
    document.getElementById('packages-section')?.scrollIntoView({ behavior: 'smooth' });
  };
  async function fetchWallet(userId: string) {

    const { data, error } = await supabase
      .from("wallets")
      .select("balance")
      .eq("user_id", userId)
      .single();

    if (!error && data) {
      setWalletBalance(Number(data.balance));
    }

  }
  useEffect(() => {

    supabase.auth.getUser().then(({ data }) => {

      setUser(data.user);

      if (data.user) {
        fetchWallet(data.user.id);
      }

    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);

      if (session?.user) {
        fetchWallet(session.user.id);
      } else {
        setWalletBalance(0);
      }
    });

    return () => subscription.unsubscribe();

  }, []);
  console.log("Current User:", user);
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-900 antialiased selection:bg-sky-200 selection:text-sky-900 pb-20 sm:pb-24">

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 right-4 z-50 bg-sky-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-sky-400/30 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-sky-400" />
          <span className="text-xs sm:text-sm font-medium">{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="ml-2 text-sky-300 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 1. Header & Bottom Navigation */}
      <Header
        user={user}
        walletBalance={walletBalance}
        onOpenAuth={() => setIsAuthOpen(true)}
        onNavigate={handleNavigate}
        activeSection={activeSection}
      />

      {/* Main Page Layout */}
      <main>

        {activeSection === "explore" && (
          <>
            <Hero onExploreClick={handleExploreClick} />

            <SearchWidget
              onSearchSubmit={handleSearchSubmit}
            />
            {loadingAI && <AIMissionControl />}



            <AITripCards
              trips={aiTrips}
              onBook={() => setIsBookingOpen(true)}
            />

            <GuaranteeBar />

            <PopularPackages
              packages={POPULAR_PACKAGES}
              onSelectPackage={handleSelectPackage}
              onViewAllClick={handleExploreClick}
            />

            <PricingDetails
              onSelectPlan={handleSelectPlan}
            />

            <HowToBook />
          </>
        )}

        {activeSection === "trips" && (
          <MyTrips />
        )}

      </main>

      {/* 8. Footer & Stats Section */}
      <FooterStats />

      {/* Modals */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedPackage={selectedPackage}
        selectedPlan={selectedPlan}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

      <PayScannerModal
        isOpen={isPayOpen}
        onClose={() => setIsPayOpen(false)}
      />

      <ExpenseTrackerModal
        isOpen={isExpenseOpen}
        onClose={() => setIsExpenseOpen(false)}
      />

      <PhotoGalleryModal
        isOpen={isPhotoOpen}
        onClose={() => setIsPhotoOpen(false)}
      />
      <FloatingAIAssistant />
    </div>
  );
}
