import { useEffect, useState } from "react";
import MyTrips from "./components/MyTrips";
import { supabase } from './lib/supabase';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SearchWidget } from './components/SearchWidget';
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

  const handleSearchSubmit = (searchState: SearchState) => {
    showToast(
      `Found 12 available ${searchState.type} from ${searchState.from} to ${searchState.to} for ${searchState.travelers}!`
    );
    document.getElementById('packages-section')?.scrollIntoView({ behavior: 'smooth' });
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

    </div>
  );
}
