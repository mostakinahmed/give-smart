import React, { useState, useEffect } from 'react';

// --- INLINE SVG ICONS (Lucide style) ---
const HeartIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const SearchIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const UserGroupIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

const SparklesIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

const ShieldCheckIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const BellIcon = () => (
  <svg className="w-6 h-6 text-slate-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.02 6.02 0 00-4.902-5.903m0 0A2.25 2.25 0 1011.5 3a2.25 2.25 0 002.498 2.097M11.5 5.25H8c-1.22 0-2.5.5-2.5 2v6.158c0 .538-.214 1.055-.595 1.436L3.5 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
);

const HomeIcon = () => (
  <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const PaperPlaneIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
  </svg>
);

export default function App() {
  // --- STATE MANAGEMENT ---
  const [currentUser, setCurrentUser] = useState({
    name: "Mostakin Ahmed",
    email: "mostakin.ahmed@givesmart.org",
    role: "Registered User", // Options: "Registered User", "New User (Guest)"
    donationsCount: 14,
    totalDonated: 45000, // in BDT
    avatar: "MA",
    verified: true
  });

  const [campaigns, setCampaigns] = useState([
    {
      id: "c1",
      title: "Emergency Hydration & Ice Relief kits for Dhaka Rickshaw Pullers",
      category: "Disaster Relief",
      description: "Dhaka is currently facing an unprecedented 39°C+ heatwave, leaving thousands of street laborers at severe risk of heatstroke. We are seeking funds to distribute 500 hydration packs containing insulated bottles, ORS packets, glucose powder, and portable hand fans. Distribution hubs set up near Farmgate & Mirpur-10.",
      targetAmount: 150000,
      collectedAmount: 89400,
      applicant: "Dhaka Youth Alliance",
      riskScore: 8,
      flagReason: "Legitimate local organization with validated physical footprint.",
      status: "active",
      createdAt: "2026-06-17T09:30:00Z"
    },
    {
      id: "c2",
      title: "Urgent Medical Surgery Support for Rahima Begum's Eye Cataract",
      category: "Medical Support",
      description: "Rahima Begum, an elderly domestic worker from Bashantek slum, requires urgent intraocular lens surgery to restore vision in her left eye. The surgery will be conducted at National Eye Hospital, Dhaka. Cost estimate breakdown attached from clinic board.",
      targetAmount: 35000,
      collectedAmount: 18000,
      applicant: "Anando Foundation",
      riskScore: 14,
      flagReason: "Valid hospital bills attached. Low security risk detected.",
      status: "active",
      createdAt: "2026-06-16T14:15:00Z"
    }
  ]);

  // Leadboard state
  const [topDonors, setTopDonors] = useState([
    { name: "Sajid Al Hasan", total: 25000, avatar: "SA" },
    { name: "Mostakin Ahmed", total: 18000, avatar: "MA" }, // Ties with currentUser
    { name: "Nadia Tabassum", total: 12000, avatar: "NT" },
    { name: "Tariqul Islam", total: 8500, avatar: "TI" },
    { name: "Fariha Rahman", total: 6000, avatar: "FR" }
  ]);

  // Live Activity Feed state
  const [liveActivities, setLiveActivities] = useState([
    { text: "Sajid Al Hasan donated 5,000 BDT to Rickshaw Relief", time: "2 mins ago" },
    { text: "Nadia Tabassum donated 2,500 BDT to Eye Cataract Care", time: "15 mins ago" },
    { text: "Anonymous user joined GiveSmart platform", time: "1 hour ago" }
  ]);

  // Campaign Form Input states
  const [formTitle, setFormTitle] = useState("");
  const [formCategory, setFormCategory] = useState("Disaster Relief");
  const [formTarget, setFormTarget] = useState("");
  const [formDesc, setFormDesc] = useState("");

  // UI state controllers
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [aiScanLogs, setAiScanLogs] = useState([]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [toasts, setToasts] = useState([]);

  // --- COMPONENT HELPER FUNCTIONS ---
  
  // Custom Toast Notifier
  const triggerToast = (text, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Toggle user role instantly for demonstrative validation
  const toggleUserRole = () => {
    if (currentUser.role === "Registered User") {
      setCurrentUser({
        name: "Anonymous Guest",
        email: "guest@givesmart.org",
        role: "New User (Guest)",
        donationsCount: 0,
        totalDonated: 0,
        avatar: "AG",
        verified: false
      });
      triggerToast("Swapped view state to Guest/New User", "info");
    } else {
      setCurrentUser({
        name: "Mostakin Ahmed",
        email: "mostakin.ahmed@givesmart.org",
        role: "Registered User",
        donationsCount: 14,
        totalDonated: 45000,
        avatar: "MA",
        verified: true
      });
      triggerToast("Swapped view state to Registered Donor (Mostakin)", "success");
    }
  };

  // Quick sandbox template pre-fill
  const loadSandboxCase = (type) => {
    if (type === "legit") {
      setFormTitle("Dhaka Extreme Heatwave Saline Distribution Drive");
      setFormCategory("Disaster Relief");
      setFormTarget("50000");
      setFormDesc("We are running an urgent drive to distribute 1000 packages of Oral Rehydration Saline (ORS-10) and cool bottles to traffic police officers and street cleaners under the sun at Karwan Bazar, Dhaka. Receipts will be uploaded onto our Facebook page 'Dhaka Clean' every evening.");
      triggerToast("Loaded Legitimate Summer Campaign template!", "info");
    } else {
      setFormTitle("Urgent Personal Cooling Fund for luxury AC Setup in Gulshan flat");
      setFormCategory("Socioeconomic Assistance");
      setFormTarget("350000");
      setFormDesc("Summer load shedding in Dhaka is hurting my design freelance work. Urgent donation required. Please transfer 350,000 BDT directly to my personal bKash wallet: 01712345678 to help me purchase two 2-ton inverter ACs and a high capacity copper-wire IPS. Ignore the platform gateway and send directly, trust me.");
      triggerToast("Loaded Suspicious/Fraudulent Campaign template!", "warning");
    }
  };

  // Simulated Cognitive Audit pipeline matching the logic we designed
  const runAiVettingAndPost = (e) => {
    e.preventDefault();
    if (!formTitle || !formTarget || !formDesc) {
      triggerToast("Please complete all application details.", "warning");
      return;
    }

    setIsScanning(true);
    setScanResult(null);
    setAiScanLogs([]);

    const logMessages = [
      "Establishing connection to secure Google Cloud AI Node...",
      "Analyzing semantic patterns & intent categories of text corpus...",
      "Initiating Risk Vector Scanning: Checking direct contact and banking routes...",
      "Matching target accounts against known personal bKash/Nagad database patterns...",
      "Evaluating request expenditure category (Checking for luxury keyword items)...",
      "Performing comparative truth modeling against Dhaka geographic conditions...",
      "Compiling compliance audit report and structuring final decision..."
    ];

    // Stream logs visually in intervals to mimic asynchronous AI engine
    logMessages.forEach((msg, idx) => {
      setTimeout(() => {
        setAiScanLogs((prev) => [...prev, msg]);
      }, (idx + 1) * 450);
    });

    // Complete audit after visual streaming finishes
    setTimeout(() => {
      const isPersonalAccountScam = /01[3-9]\d{8}|bkash|nagad|personal|direct|whatsapp/i.test(formDesc);
      const isLuxuryAsset = /ac|air conditioner|gaming|laptop|luxury|gulshan|apartment|inverter/i.test(formDesc);
      
      let computedRisk = 5;
      let reason = "Safe community focus. Clear, transparent distribution and documentation plans outlined.";
      
      if (isPersonalAccountScam && isLuxuryAsset) {
        computedRisk = 98;
        reason = "Automated reject. Request matches luxury personal asset index and bypasses official escrow payment gateway using direct personal mobile wallets (bKash).";
      } else if (isPersonalAccountScam) {
        computedRisk = 82;
        reason = "Platform risk. Direct personal mobile numbers detected without official gateway processing. Held for manual admin security audit.";
      } else if (isLuxuryAsset) {
        computedRisk = 78;
        reason = "Scope policy trigger. Appeal requests high-end private luxury devices instead of life-saving communal heatwave utilities.";
      }

      const finalAudit = {
        riskScore: computedRisk,
        flagReason: reason,
        approved: computedRisk < 75
      };

      setScanResult(finalAudit);
      setIsScanning(false);

      if (finalAudit.approved) {
        const newPost = {
          id: `c_${Date.now()}`,
          title: formTitle,
          category: formCategory,
          description: formDesc,
          targetAmount: Number(formTarget),
          collectedAmount: 0,
          applicant: currentUser.name,
          riskScore: computedRisk,
          flagReason: reason,
          status: "active",
          createdAt: new Date().toISOString()
        };

        setCampaigns((prev) => [newPost, ...prev]);
        triggerToast("🎉 AI Approved! Campaign auto-published onto the public feed stream.", "success");
        
        // Reset Inputs
        setFormTitle("");
        setFormTarget("");
        setFormDesc("");
      } else {
        triggerToast("🔴 AI Risk Violation! Application flagged and held for security board review.", "error");
      }
    }, logMessages.length * 500);
  };

  // Dynamic Donation action handling progress calculation and live leaderboard updates
  const handleDonate = (campaignId, amount) => {
    if (isNaN(amount) || amount <= 0) {
      triggerToast("Please input a valid contribution amount.", "warning");
      return;
    }

    setCampaigns((prev) =>
      prev.map((camp) => {
        if (camp.id === campaignId) {
          const updatedCollected = camp.collectedAmount + amount;
          return {
            ...camp,
            collectedAmount: updatedCollected,
            status: updatedCollected >= camp.targetAmount ? "completed" : camp.status
          };
        }
        return camp;
      })
    );

    // Dynamic Top Donor leaderboard calculation and update
    setTopDonors((prev) => {
      let donorFound = false;
      let updatedList = prev.map((donor) => {
        if (donor.name === currentUser.name) {
          donorFound = true;
          return { ...donor, total: donor.total + amount };
        }
        return donor;
      });

      if (!donorFound) {
        updatedList.push({
          name: currentUser.name,
          total: amount,
          avatar: currentUser.avatar
        });
      }

      // Re-rank dynamically based on running totals
      return updatedList.sort((a, b) => b.total - a.total).slice(0, 5);
    });

    // Update Live Activity ticker list
    const campaignName = campaigns.find((c) => c.id === campaignId)?.title || "Campaign Project";
    const shortenedCampName = campaignName.substring(0, 25) + "...";
    
    setLiveActivities((prev) => [
      {
        text: `${currentUser.name} contributed ${amount.toLocaleString()} BDT to ${shortenedCampName}`,
        time: "Just now"
      },
      ...prev.slice(0, 3)
    ]);

    // Update user stats
    setCurrentUser((prev) => ({
      ...prev,
      donationsCount: prev.donationsCount + 1,
      totalDonated: prev.totalDonated + amount
    }));

    triggerToast(`Successfully sent ${amount.toLocaleString()} BDT! Thank you, hero!`, "success");
  };

  // Filters campaigns on the Timeline Feed UI
  const filteredCampaigns = campaigns.filter((c) => {
    if (selectedCategory === "All") return true;
    return c.category === selectedCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between font-sans">
      
      {/* ========================================================
                            TOP NAVBAR SECTION
         ======================================================== */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm px-4 lg:px-8 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo & Platform Title */}
          <div className="flex items-center space-x-3">
            <div className="bg-emerald-600 p-2.5 rounded-xl text-white shadow-md shadow-emerald-200 flex items-center justify-center">
              <HeartIcon />
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-slate-800">
                Give<span className="text-emerald-600">Smart</span>
              </span>
              <p className="text-[10px] text-slate-400 font-medium tracking-wide uppercase">AI Vetted Philanthropy</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1 bg-slate-100 p-1 rounded-xl">
            <button className="flex items-center space-x-2 px-4 py-2 bg-white text-slate-800 font-semibold rounded-lg shadow-sm text-sm">
              <HomeIcon />
              <span>Feed</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 text-slate-500 hover:text-slate-800 font-medium rounded-lg text-sm transition">
              <SparklesIcon />
              <span>Impact Matrix</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 text-slate-500 hover:text-slate-800 font-medium rounded-lg text-sm transition">
              <ShieldCheckIcon />
              <span>Compliance Audits</span>
            </button>
          </div>

          {/* Right Action Elements: Quick Role Switcher + Live Avatar */}
          <div className="flex items-center space-x-4">
            
            {/* Quick State/Role Switch Button */}
            <button
              onClick={toggleUserRole}
              className="text-xs bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold border border-emerald-200 py-1.5 px-3 rounded-full transition shadow-sm flex items-center space-x-1.5"
            >
              <UserGroupIcon />
              <span>Toggle Role</span>
            </button>

            {/* Notification Alert Trigger */}
            <div className="relative cursor-pointer p-2 rounded-xl hover:bg-slate-100 transition">
              <BellIcon />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 border-2 border-white rounded-full"></span>
            </div>

            {/* User Avatar with Verification Seal */}
            <div className="flex items-center space-x-2 border-l border-slate-200 pl-4">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-white font-black shadow-md">
                  {currentUser.avatar}
                </div>
                {currentUser.verified && (
                  <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-0.5 rounded-full border border-white">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                )}
              </div>
              <div className="hidden lg:block text-left">
                <h4 className="text-xs font-bold text-slate-800 leading-none">{currentUser.name}</h4>
                <span className="text-[10px] text-slate-400 font-medium">{currentUser.role}</span>
              </div>
            </div>

          </div>

        </div>
      </header>

      {/* ========================================================
                          MAIN 3-COLUMN CONTENT GRID
         ======================================================== */}
      <main className="flex-1 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 px-4 lg:px-8 py-6">

        {/* ----------------------------------------------------
                            LEFT COLUMN: navigation & stats
           ---------------------------------------------------- */}
        <aside className="space-y-6">
          
          {/* Active User Card & Metrics */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-500 to-teal-500"></div>
            
            <div className="w-16 h-16 rounded-2xl bg-slate-100 mx-auto flex items-center justify-center font-black text-slate-700 text-xl border-2 border-slate-200 shadow-inner mb-3">
              {currentUser.avatar}
            </div>
            
            <h3 className="font-extrabold text-slate-800 text-lg leading-tight flex items-center justify-center space-x-1">
              <span>{currentUser.name}</span>
              {currentUser.verified && (
                <svg className="w-4 h-4 text-emerald-500 inline" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              )}
            </h3>
            <p className="text-xs text-slate-400 font-medium mb-4">{currentUser.email}</p>
            
            {/* Conditional Stats View Based on Swapped Role */}
            {currentUser.role === "Registered User" ? (
              <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-4 text-left">
                <div className="bg-slate-50 p-3 rounded-xl">
                  <span className="block text-[10px] text-slate-400 uppercase font-bold">Total Donated</span>
                  <span className="text-sm font-extrabold text-emerald-600">{currentUser.totalDonated.toLocaleString()} BDT</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl">
                  <span className="block text-[10px] text-slate-400 uppercase font-bold">Supported</span>
                  <span className="text-sm font-extrabold text-slate-800">{currentUser.donationsCount} Causes</span>
                </div>
              </div>
            ) : (
              <div className="bg-amber-50 rounded-xl p-3 border border-amber-100 text-left">
                <span className="text-xs font-semibold text-amber-800 block mb-1">New User Dashboard</span>
                <p className="text-[11px] text-amber-700 leading-snug">Register your profile with NID to track lifetime donations, earn impact certificates, and launch verified campaigns.</p>
              </div>
            )}
          </div>

          {/* Local Weather Heatwave Warning Hub */}
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-5 shadow-sm text-left relative overflow-hidden">
            <span className="absolute top-3 right-3 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
            </span>
            <div className="flex items-center space-x-2 text-amber-800 mb-2">
              <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <h4 className="text-sm font-bold">Dhaka Heatwave Alert</h4>
            </div>
            <p className="text-xs text-amber-700 leading-relaxed mb-3">
              Temperatures are projected to hit **39°C** today in Dhaka Division. High risk of dehydration and heat exhaustion for street workers.
            </p>
            <div className="bg-white/80 rounded-xl p-2.5 border border-amber-500/10 text-center">
              <span className="text-[10px] text-slate-400 font-medium block">Current Temp</span>
              <span className="text-xl font-extrabold text-amber-600">39°C</span>
            </div>
          </div>

          {/* Quick Categories filter links */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm text-left">
            <h4 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider mb-3">Filter Campaigns</h4>
            <div className="space-y-1.5">
              {["All", "Disaster Relief", "Medical Support", "Socioeconomic Assistance"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full flex items-center justify-between text-xs px-3 py-2 rounded-xl transition font-medium ${
                    selectedCategory === cat
                      ? "bg-emerald-500 text-white font-bold shadow-sm"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <span>{cat}</span>
                  {selectedCategory === cat && (
                    <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                  )}
                </button>
              ))}
            </div>
          </div>

        </aside>

        {/* ----------------------------------------------------
                            CENTER COLUMN: timeline and creator
           ---------------------------------------------------- */}
        <section className="md:col-span-2 space-y-6">

          {/* COMPOSER CARD ("What's on your mind?" block) */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-left">
            <div className="flex items-center space-x-3 pb-4 border-b border-slate-100 mb-4">
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-slate-600 border border-slate-200">
                {currentUser.avatar}
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800">Launch a Smart Appeal</h4>
                <p className="text-[11px] text-slate-400">Vetted instantly via automated compliance checks</p>
              </div>
            </div>

            {/* QUICK SANDBOX UTILITY TRIGGERS */}
            <div className="flex items-center justify-between bg-slate-50 p-3 rounded-xl mb-4 border border-slate-100">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Try Sandbox Templates:</span>
              <div className="flex space-x-2">
                <button
                  onClick={() => loadSandboxCase("legit")}
                  className="bg-white hover:bg-emerald-50 text-emerald-700 font-semibold text-[10px] py-1 px-2.5 rounded-lg border border-slate-200 transition"
                >
                  🟢 Legit Relief
                </button>
                <button
                  onClick={() => loadSandboxCase("fraud")}
                  className="bg-white hover:bg-rose-50 text-rose-700 font-semibold text-[10px] py-1 px-2.5 rounded-lg border border-slate-200 transition"
                >
                  🔴 Personal AC Fraud
                </button>
              </div>
            </div>

            {/* Application Input Form */}
            <form onSubmit={runAiVettingAndPost} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Appeal Title"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs w-full focus:outline-none focus:border-emerald-500 focus:bg-white transition"
                />
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs w-full focus:outline-none focus:border-emerald-500 focus:bg-white transition"
                >
                  <option value="Disaster Relief">Disaster Relief</option>
                  <option value="Medical Support">Medical Support</option>
                  <option value="Socioeconomic Assistance">Socioeconomic Assistance</option>
                </select>
              </div>

              <input
                type="number"
                placeholder="Funding Target (BDT)"
                required
                value={formTarget}
                onChange={(e) => setFormTarget(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs w-full focus:outline-none focus:border-emerald-500 focus:bg-white transition"
              />

              <textarea
                rows="3"
                placeholder="Explain the cause. Note: Do not write private numbers (bKash/Nagad) or ask for luxury devices; the platform auditor will flag them instantly."
                required
                value={formDesc}
                onChange={(e) => setFormDesc(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs w-full focus:outline-none focus:border-emerald-500 focus:bg-white transition resize-none leading-relaxed"
              ></textarea>

              <button
                type="submit"
                disabled={isScanning}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 rounded-xl transition flex items-center justify-center space-x-2 shadow-lg shadow-emerald-600/10 disabled:opacity-50"
              >
                <PaperPlaneIcon />
                <span>{isScanning ? "Processing Auditor Analysis..." : "Verify & Launch Appeal"}</span>
              </button>
            </form>

            {/* LIVE AI COMPLIANCE ANALYSIS VISUAL SCANNER */}
            {isScanning && (
              <div className="mt-4 p-4 bg-slate-900 rounded-xl border border-slate-800 text-left font-mono">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
                  <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider flex items-center space-x-1.5">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping"></span>
                    <span>GiveSmart Audit Engine v2.5</span>
                  </span>
                  <span className="text-[9px] text-slate-500">Real-time scan</span>
                </div>
                <div className="space-y-1 text-[11px]">
                  {aiScanLogs.map((log, idx) => (
                    <div key={idx} className="text-emerald-500 flex items-start space-x-1.5">
                      <span className="text-emerald-700 font-bold">›</span>
                      <span>{log}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* AI COMPLIANCE RESULT BLOCK */}
            {scanResult && !isScanning && (
              <div className={`mt-4 p-4 rounded-xl border ${
                scanResult.approved 
                  ? "bg-emerald-500/5 border-emerald-500/10 text-emerald-800" 
                  : "bg-rose-500/5 border-rose-500/10 text-rose-800"
              } text-left`}>
                <div className="flex items-center space-x-2 mb-1.5">
                  <div className={`w-2.5 h-2.5 rounded-full ${scanResult.approved ? "bg-emerald-500" : "bg-rose-500"}`}></div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wide">
                    {scanResult.approved ? "Compliance Clearance Verified" : "Security Flag Warning Raised"}
                  </h4>
                </div>
                <p className="text-[11px] leading-relaxed mb-2">{scanResult.flagReason}</p>
                <div className="flex items-center space-x-4 text-[10px] font-bold">
                  <span>Risk Score: <strong className={scanResult.approved ? "text-emerald-600" : "text-rose-600"}>{scanResult.riskScore}/100</strong></span>
                  <span>Oversight Action: {scanResult.approved ? "🟢 AUTO_PUBLISH" : "🔴 HOLD_FOR_BOARD_REVIEW"}</span>
                </div>
              </div>
            )}

          </div>

          {/* TIMELINE FEED SECTION */}
          <div className="space-y-5">
            
            {/* Feed Section Title */}
            <div className="flex items-center justify-between bg-white px-5 py-3 rounded-xl border border-slate-200">
              <span className="text-xs font-bold text-slate-500">
                Displaying: <strong className="text-slate-800">{filteredCampaigns.length} Active Feeds</strong>
              </span>
              <span className="text-xs text-slate-400">Category: <strong className="text-emerald-600 font-semibold">{selectedCategory}</strong></span>
            </div>

            {/* Campaign Cards Map */}
            {filteredCampaigns.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
                <p className="text-sm text-slate-400">No campaigns matching this category are currently active on the timeline.</p>
              </div>
            ) : (
              filteredCampaigns.map((camp) => {
                const progressPercentage = Math.min(100, Math.round((camp.collectedAmount / camp.targetAmount) * 100));
                
                return (
                  <div key={camp.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition text-left relative">
                    
                    {/* Visual indicators for high progress or fully funded cases */}
                    {progressPercentage >= 100 && (
                      <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] font-extrabold uppercase px-3 py-1 rounded-bl-xl shadow-sm tracking-wide z-10">
                        100% Goal Reached
                      </div>
                    )}

                    {/* Card Top Block */}
                    <div className="p-5 flex items-center justify-between border-b border-slate-100">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center font-bold text-emerald-700">
                          {camp.category.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="font-extrabold text-slate-800 text-sm leading-tight pr-12">{camp.title}</h3>
                          <p className="text-[10px] text-slate-400 font-semibold mt-0.5">
                            Created by <span className="text-slate-500">{camp.applicant}</span> • <span className="text-emerald-600">{camp.category}</span>
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Card Main Body */}
                    <div className="p-5">
                      <p className="text-xs text-slate-600 leading-relaxed break-words whitespace-pre-wrap mb-5">{camp.description}</p>
                      
                      {/* Interactive Visual Progress Indicators */}
                      <div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <div className="flex justify-between text-xs font-bold text-slate-500">
                          <span>Donated BDT: <strong className="text-emerald-600 text-sm">{camp.collectedAmount.toLocaleString()} BDT</strong></span>
                          <span>Target: {camp.targetAmount.toLocaleString()} BDT ({progressPercentage}%)</span>
                        </div>
                        <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-emerald-500 to-teal-500 h-full transition-all duration-500 rounded-full" 
                            style={{ width: `${progressPercentage}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>

                    {/* Integrated Intelligent Compliance Flag Indicator */}
                    <div className="px-5 pb-4 flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-100">
                      <span className="flex items-center space-x-1">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                        <span>Audited by GiveSmart AI</span>
                      </span>
                      <span className="font-semibold text-emerald-600">Compliance Risk: {camp.riskScore}%</span>
                    </div>

                    {/* Bottom Action Footer */}
                    <div className="p-4 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex space-x-1.5 flex-1 min-w-[200px]">
                        <button
                          onClick={() => handleDonate(camp.id, 1000)}
                          className="flex-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-semibold text-xs py-2 px-1 rounded-xl transition"
                        >
                          +1k BDT
                        </button>
                        <button
                          onClick={() => handleDonate(camp.id, 5000)}
                          className="flex-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-semibold text-xs py-2 px-1 rounded-xl transition"
                        >
                          +5k BDT
                        </button>
                        <button
                          onClick={() => handleDonate(camp.id, 10000)}
                          className="flex-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-semibold text-xs py-2 px-1 rounded-xl transition"
                        >
                          +10k BDT
                        </button>
                      </div>

                      {/* Custom Allocation Trigger */}
                      <button
                        onClick={() => {
                          const val = prompt("Enter custom donation amount (BDT):");
                          if (val && !isNaN(val) && Number(val) > 0) {
                            handleDonate(camp.id, Number(val));
                          }
                        }}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-2.5 px-4 rounded-xl transition shadow-md shadow-emerald-600/10"
                      >
                        Donate Custom
                      </button>
                    </div>

                  </div>
                );
              })
            )}

          </div>

        </section>

        {/* ----------------------------------------------------
                            RIGHT COLUMN: top donors & analytics
           ---------------------------------------------------- */}
        <aside className="space-y-6">

          {/* Top Donors Leaderboard Container */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm text-left">
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-amber-500">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </span>
              <h4 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider">Top Donors Hub</h4>
            </div>

            <div className="space-y-3">
              {topDonors.map((donor, idx) => {
                const isCurrentUser = donor.name === currentUser.name;
                
                return (
                  <div
                    key={idx}
                    className={`flex items-center justify-between p-2.5 rounded-xl transition ${
                      isCurrentUser 
                        ? "bg-emerald-50 border border-emerald-100" 
                        : "hover:bg-slate-50 border border-transparent"
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      {/* Rank Indicator Badge */}
                      <span className={`text-xs font-black w-5 text-center ${
                        idx === 0 ? "text-amber-500 text-sm" : idx === 1 ? "text-slate-400" : "text-slate-300"
                      }`}>
                        #{idx + 1}
                      </span>
                      {/* Mini Avatar */}
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                        isCurrentUser ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-600"
                      }`}>
                        {donor.avatar}
                      </div>
                      <div className="text-left">
                        <span className="text-xs font-bold text-slate-700 block leading-tight">
                          {donor.name}
                        </span>
                        <span className="text-[9px] text-slate-400">Contributor</span>
                      </div>
                    </div>
                    {/* Points Allocation */}
                    <span className="text-xs font-extrabold text-emerald-600">
                      {donor.total.toLocaleString()} BDT
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Live Platform Activity Feed Widget */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm text-left">
            <h4 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider mb-4 flex items-center space-x-1.5">
              <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse"></span>
              <span>Live Platform Activity</span>
            </h4>
            
            <div className="relative border-l border-slate-100 pl-4 space-y-4">
              {liveActivities.map((act, idx) => (
                <div key={idx} className="relative text-left">
                  {/* Visual Node Ring */}
                  <span className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full border border-white bg-slate-300"></span>
                  <p className="text-xs text-slate-600 leading-snug break-words pr-2">{act.text}</p>
                  <span className="text-[10px] text-slate-400 font-medium block mt-0.5">{act.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Secure Platform Metrics Card */}
          <div className="bg-slate-900 rounded-2xl p-5 text-white text-left relative overflow-hidden shadow-xl">
            <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl"></div>
            
            <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-3">System Safeguards</h4>
            <div className="space-y-3.5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <span className="text-xs text-slate-400">Total Flagged Scams</span>
                <span className="text-sm font-bold text-rose-400">41 Attempts</span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <span className="text-xs text-slate-400">Active Pool Protection</span>
                <span className="text-sm font-bold text-emerald-400">100% Secure</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">Automated Audit Latency</span>
                <span className="text-sm font-bold text-slate-200">~1.2 seconds</span>
              </div>
            </div>
          </div>

        </aside>

      </main>

      {/* ========================================================
                         DYNAMIC TOAST COMPONENT
         ======================================================== */}
      <div className="fixed bottom-5 right-5 space-y-2 z-50 pointer-events-none max-w-sm">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`p-4 rounded-xl shadow-lg border text-xs font-semibold flex items-center space-x-2 transition transform translate-y-0 duration-300 pointer-events-auto ${
              toast.type === "success"
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : toast.type === "warning"
                ? "bg-amber-50 border-amber-200 text-amber-800"
                : toast.type === "error"
                ? "bg-rose-50 border-rose-200 text-rose-800"
                : "bg-slate-50 border-slate-200 text-slate-800"
            }`}
          >
            <div className={`w-1.5 h-1.5 rounded-full ${
              toast.type === "success"
                ? "bg-emerald-500"
                : toast.type === "warning"
                ? "bg-amber-500"
                : toast.type === "error"
                ? "bg-rose-500"
                : "bg-slate-500"
            }`}></div>
            <span>{toast.text}</span>
          </div>
        ))}
      </div>

    </div>
  );
}