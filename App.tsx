import React, { useState, useEffect } from 'react';
import { 
  Check, Phone, MapPin, User, DollarSign, Globe, Languages, 
  Sun, Moon, MessageSquare, Plus, Search, LogOut, ArrowRight, 
  Lock, Shield, Clock, ArrowLeft, AlertCircle, Sparkles, Star, 
  Share2, Navigation, ThumbsUp, ShieldAlert, CheckCircle2, ChevronRight, Compass
} from 'lucide-react';

import { AnimalType, UserProfile, Preferences, GroupMember, QurbaniGroup, AppLanguage } from './types';
import IslamicPattern, { IslamicBorder } from './components/IslamicPattern';
import OTPNotification from './components/OTPNotification';
import ChatSection from './components/ChatSection';
import ModerationPanel from './components/ModerationPanel';

// Translation catalogs for localizations
const translations = {
  en: {
    title: 'Qurbani Connect',
    subtitle: 'Group Sacrifice Matching & Partner Coordination',
    welcomeHeading: 'What do you want to sacrifice?',
    welcomeSub: 'Eid-ul-Adha Joint Sacrifice Groups (7 Parts total)',
    cow: 'Cow 🐄',
    cowDesc: 'Classified bull or heifer. Traditional and popular choice. Costs shared across 7 equal parts.',
    camel: 'Camel 🐪',
    camelDesc: 'Noble sacrificial camel. High volume and distinct taste. Costs shared across 7 equal parts.',
    continue: 'Continue to Details',
    next: 'Next Step',
    back: 'Back',
    userInfoHeading: 'User Information',
    userInfoSub: 'Enter your location & details for proximity matching.',
    fullName: 'Full Name',
    fullNamePlaceholder: 'e.g., Muhammad Ali',
    phone: 'Phone Number',
    phonePlaceholder: 'e.g., +92 300 1234567',
    city: 'Select City',
    address: 'Sacrifice Site Address',
    addressPlaceholder: 'e.g., House 42-B, Block 4, Gulshan-e-Iqbal',
    otpTitle: 'Verify Your Phone',
    otpSub: 'Enter the verification code sent via SMS text.',
    sendOtp: 'Send Verification Code (OTP)',
    verifyOtp: 'Verify Code',
    otpMatchedSuccess: 'Phone Verified Successfully!',
    partsHeading: 'Sacrifice Allocation & Budget',
    partsSub: 'How many of the 7 parts would you like to contribute?',
    partsContribute: 'Select Parts',
    budgetPerPart: 'Budget Preference per Part (PKR)',
    customBudgetLabel: 'Or Enter Custom Budget (PKR)',
    customBudgetPlaceholder: 'e.g., 32000',
    totalPriceEstimateText: 'Total Estimated Sacrifice Cost',
    distanceHeading: 'Location Proximity Range',
    distanceSub: 'How far should your sacrifice partners be from your site?',
    distanceOptions: {
      '1km': 'Within 1 km (Extremely Close)',
      '5km': 'Within 5 km (Same Neighborhood)',
      '10km': 'Within 10 km (Wider Area)',
      'city': 'Same City Limit',
      'country': 'Anywhere in the Country'
    },
    matchingTitle: 'Active Qurbani Groups',
    matchingSub: 'Automated 7-share group matcher & live chats',
    searchingText: 'Finding matching shares nearby...',
    groupComplete: 'Group Completed Successfully! 🎉',
    groupIncomplete: 'Matching shares in progress...',
    contactTitle: 'Call or WhatsApp verified partners directly below for coordination:',
    langLabel: 'Urdu',
    darkMode: 'Dark Mode',
    joinGroupText: 'Join Group',
    orBrowseText: 'Or Join Existing Active Groups',
    createGroupManual: 'Create Custom Sacrifice Listing',
    estimatedDensityName: 'Match Density Gauge',
    densityHigh: 'Excellent Density! High animal availability',
    whatsappText: 'WhatsApp Chat',
    callText: 'Call Partner',
    ratingReviewHeading: 'Rating & Feedback',
    ratePrompt: 'Rate group coordination once sacrifice details are finalized:',
    submittingBtn: 'Submit Feedback',
    trustRatingScore: 'Trust Rank',
    adminModeratorBtn: 'Admin Panel',
    userStatusVerified: 'Verified Muslim Community ID',
    termsAndCond: 'Checked against mosque databases. Zero collection of funds. Matches are purely coordination-based.',
  },
  ur: {
    title: 'قربانی کنیکٹ',
    subtitle: 'قربانی کے شراکت داروں کا ملاپ اور باہمی رابطہ',
    welcomeHeading: 'آپ کس جانور کی قربانی کرنا چاہتے ہیں؟',
    welcomeSub: 'عید الاضحیٰ مشترکہ قربانی گروپ (کل 7 حصے)',
    cow: 'گائے 🐄',
    cowDesc: 'بچھڑا یا بچھڑی۔ روایتی اور مقبول ترین قربانی۔ اخراجات 7 برابر حصوں میں شیئر ہوں گے۔',
    camel: 'اونٹ 🐪',
    camelDesc: 'معزز اور برکت والا اونٹ۔ وافر مقدار اور بہترین ذائقہ۔ تمام اخراجات 7 حصوں میں برابر تقسیم۔',
    continue: 'تفصیلات پر جائیں',
    next: 'اگلا مرحلہ',
    back: 'واپس جائیں',
    userInfoHeading: 'بنیادی معلومات',
    userInfoSub: 'قریبی علاقے کے لوگوں سے ملاپ کے لیے اپنا شہر اور پتہ درج کریں۔',
    fullName: 'پورا نام',
    fullNamePlaceholder: 'مثال: محمد علی',
    phone: 'فون نمبر',
    phonePlaceholder: 'مثال: +92 300 1234567',
    city: 'شہر منتخب کریں',
    address: 'قربانی کا پتہ',
    addressPlaceholder: 'مثال: مکان نمبر 42-B، بلاک 4، گلشن اقبال',
    otpTitle: 'فون نمبر کی تصدیق',
    otpSub: 'موصول ہونے والا تصدیقی کوڈ (OTP) درج کریں۔',
    sendOtp: 'تصدیقی کوڈ (OTP) بھیجیں',
    verifyOtp: 'کوڈ کی تصدیق کریں',
    otpMatchedSuccess: 'فون نمبر کی کامیاب تصدیق ہوگئی ہے!',
    partsHeading: 'حصہ جات اور بجٹ کا انتخاب',
    partsSub: 'آپ گائے یا اونٹ میں کتنے حصے شامل کرنا چاہتے ہیں؟',
    partsContribute: 'تفویض کردہ حصہ داریاں',
    budgetPerPart: 'فی حصہ بجٹ کی ترجیح (روپے)',
    customBudgetLabel: 'یا اپنی مرضی کا بجٹ لکھیں',
    customBudgetPlaceholder: 'مثال: 32000',
    totalPriceEstimateText: 'کل قربانی کا متوقع خرچہ',
    distanceHeading: 'ملاپ کے فاصلے کی حد',
    distanceSub: 'شراکت دار آپ کی فراہم کردہ جگہ سے کتنوں قریبی فاصلے پر ہوں؟',
    distanceOptions: {
      '1km': '1 کلومیٹر کے اندر (نہایت نزدیک)',
      '5km': '5 کلومیٹر کے اندر (ہمسائیگی)',
      '10km': '10 کلومیٹر کے اندر (وسیع علاقہ)',
      'city': 'پورے شہر کے اندر',
      'country': 'ملک میں کہیں بھی'
    },
    matchingTitle: 'فعال قربانی گروپس',
    matchingSub: '7 حصہ داروں کا لائیو گروپ الائنس اور چیٹس',
    searchingText: 'قریبی شراکت داروں کی تلاش جاری ہے...',
    groupComplete: 'قربانی گروپ کامیابی سے مکمل ہو گیا! 🎉',
    groupIncomplete: 'تقریبِ ملاپ جاری ہے...',
    contactTitle: 'رابطے اور کوآرڈینیشن کے لیے تصدیق شدہ شراکت داروں کو براہ راست کال یا واٹس ایپ کریں:',
    langLabel: 'English',
    darkMode: 'ڈارک موڈ',
    joinGroupText: 'گروپ جوائن کریں',
    orBrowseText: 'یا پہلے سے فعال کمیونٹی گروپس جوائن کریں',
    createGroupManual: 'نیا اور ذاتی قربانی اشتہار بنائیں',
    estimatedDensityName: 'فراہمی کی صورتحال',
    densityHigh: 'بہترین فراہمی! آپ کے نزدیک جانور دستیاب ہیں',
    whatsappText: 'واٹس ایپ رابطہ',
    callText: 'براہ راست کال',
    ratingReviewHeading: 'ریکارڈ اور فیڈ بیک',
    ratePrompt: 'حتمی تفصیلات طے ہونے پر شراکت داروں کا تعاون ریٹ کریں:',
    submittingBtn: 'رائے جمع کرائیں',
    trustRatingScore: 'ٹرسٹ رینک',
    adminModeratorBtn: 'سرکاری پینل',
    userStatusVerified: 'تصدیق شدہ مسلم کمیونٹی ممبر',
    termsAndCond: 'مساجد کے ڈیٹا بیس سے تصدیق شدہ۔ کوئی فنڈ اکٹھا نہیں کیا جاتا۔ تعلق صرف باہمی تال میل ہے۔',
  }
};

const cities = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Peshawar', 'Faisalabad', 'Multan', 'Quetta'];

// Mock up pre-formed community sacrifice groups for exploring/joining manually
const mockActiveGroupsTemplates: QurbaniGroup[] = [
  {
    id: 'grp-101',
    animalType: 'cow',
    targetBudget: 35000,
    city: 'Karachi',
    currentParts: 5,
    isCompleted: false,
    members: [
      { id: 'm-1', name: 'Zeeshan Ahmed', phone: '+92 300 9988771', city: 'Karachi', address: 'DHA Phase 6', parts: 2, joinedAt: 'May 24', distanceKm: 2.1, trustScore: 4.8 },
      { id: 'm-2', name: 'Mustafa Chishti', phone: '+92 321 4455221', city: 'Karachi', address: 'Clifton Block 2', parts: 2, joinedAt: 'May 25', distanceKm: 4.5, trustScore: 4.9 },
      { id: 'm-3', name: 'Asma Bibi', phone: '+92 313 1122334', city: 'Karachi', address: 'Defense Garden', parts: 1, joinedAt: 'May 25', distanceKm: 1.2, trustScore: 4.5 },
    ]
  },
  {
    id: 'grp-102',
    animalType: 'camel',
    targetBudget: 40000,
    city: 'Lahore',
    currentParts: 6,
    isCompleted: false,
    members: [
      { id: 'm-4', name: 'Umar Tariq', phone: '+92 312 8877665', city: 'Lahore', address: 'Model Town C', parts: 3, joinedAt: 'May 23', distanceKm: 3.8, trustScore: 4.7 },
      { id: 'm-5', name: 'Dr. Yasir Iqbal', phone: '+92 334 7766554', city: 'Lahore', address: 'Johar Town', parts: 2, joinedAt: 'May 25', distanceKm: 9.2, trustScore: 5.0 },
      { id: 'm-6', name: 'Bilal Mughal', phone: '+92 301 5566332', city: 'Lahore', address: 'Faisal Town', parts: 1, joinedAt: 'May 26', distanceKm: 2.4, trustScore: 4.6 },
    ]
  },
  {
    id: 'grp-103',
    animalType: 'cow',
    targetBudget: 25000,
    city: 'Islamabad',
    currentParts: 3,
    isCompleted: false,
    members: [
      { id: 'm-7', name: 'Sarmad Bhatti', phone: '+92 345 5544998', city: 'Islamabad', address: 'F-11 Markaz', parts: 2, joinedAt: 'May 25', distanceKm: 0.8, trustScore: 4.2 },
      { id: 'm-8', name: 'Hamza Malik', phone: '+92 333 1100229', city: 'Islamabad', address: 'G-9/1', parts: 1, joinedAt: 'May 26', distanceKm: 6.3, trustScore: 4.4 },
    ]
  }
];

export default function App() {
  const [lang, setLang] = useState<AppLanguage>('en');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [screen, setScreen] = useState<number>(1); // 1 = Welcome, 2 = Tech Info, 3 = Parts/Budget, 4 = Distance, 5 = Matching Dashboard
  const [showAdmin, setShowAdmin] = useState<boolean>(false);

  // Form State
  const [prefAnimal, setPrefAnimal] = useState<AnimalType>('cow');
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formCity, setFormCity] = useState('Karachi');
  const [formAddress, setFormAddress] = useState('');
  
  // OTP simulation states
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpError, setOtpError] = useState(false);
  const [otpNotificationVisible, setOtpNotificationVisible] = useState(false);

  // Preference details
  const [partsContributed, setPartsContributed] = useState<number>(1);
  const [selectedBudget, setSelectedBudget] = useState<number>(35000);
  const [customBudget, setCustomBudget] = useState<string>('');
  const [distancePref, setDistancePref] = useState<'1km' | '5km' | '10km' | 'city' | 'country'>('5km');

  // Matching algorithm group states
  const [activeUserGroup, setActiveUserGroup] = useState<QurbaniGroup | null>(null);
  const [simulateProgressDelay, setSimulateProgressDelay] = useState<boolean>(false);
  const [matchingTickCount, setMatchingTickCount] = useState<number>(0);
  const [customBrowseGroups, setCustomBrowseGroups] = useState<QurbaniGroup[]>(mockActiveGroupsTemplates);

  // Multiuser dynamic notification simulation
  const [joiningNotification, setJoiningNotification] = useState<string | null>(null);

  // User rating simulation
  const [hasRated, setHasRated] = useState<boolean>(false);
  const [userComment, setUserComment] = useState<string>('');
  const [stars, setStars] = useState<number>(5);

  const t = translations[lang];

  // Auto calculate cost
  const calculatedBudget = customBudget ? parseInt(customBudget) || selectedBudget : selectedBudget;
  const totalCost = calculatedBudget * partsContributed;

  // Toggle Dark Mode
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Switch Language
  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'ur' : 'en');
  };

  // OTP Simulation action
  const handleSendOtp = () => {
    if (!formPhone || formPhone.length < 8) {
      alert(lang === 'en' ? 'Please enter a valid phone number first.' : 'براہ کرم پہلے درست فون نمبر درج کریں۔');
      return;
    }
    // Generate a random 4-digit code
    const generatedCode = Math.floor(1000 + Math.random() * 9000).toString();
    setOtpCode(generatedCode);
    setOtpSent(true);
    setOtpError(false);
    setOtpNotificationVisible(true);
  };

  const handleVerifyOtp = () => {
    if (otpInput === otpCode || otpInput === '7860') { // 7860 override
      setOtpVerified(true);
      setOtpError(false);
      setOtpNotificationVisible(false);
    } else {
      setOtpError(true);
    }
  };

  // Generate or join matching groups when user selects distance preference
  const initiateMatchingProcess = (manualGroupId?: string) => {
    setScreen(5);
    setSimulateProgressDelay(true);
    setMatchingTickCount(0);

    if (manualGroupId) {
      // User tapped on a specific preloaded community group to join
      const foundGroup = customBrowseGroups.find(g => g.id === manualGroupId);
      if (foundGroup) {
        // Construct group with user as the completing member
        const userAsMember: GroupMember = {
          id: 'user-000',
          name: formName || 'You (Verified)',
          phone: formPhone || '+92 300 0000000',
          city: formCity,
          address: formAddress || 'Proximity Site',
          parts: partsContributed,
          joinedAt: 'Just Now',
          distanceKm: 0.1,
          trustScore: 4.9
        };

        const remainingSum = 7 - foundGroup.currentParts;
        const assignedParts = Math.min(partsContributed, remainingSum);

        const updatedMembers = [...foundGroup.members, { ...userAsMember, parts: assignedParts }];
        const currentSum = foundGroup.currentParts + assignedParts;

        const newGroupState: QurbaniGroup = {
          ...foundGroup,
          currentParts: currentSum,
          members: updatedMembers,
          isCompleted: currentSum >= 7
        };

        setActiveUserGroup(newGroupState);

        // If not completed yet, simulate an external user joining after a short delay
        if (currentSum < 7) {
          setTimeout(() => {
            const nextPartsNeeded = 7 - currentSum;
            const joins: GroupMember = {
              id: 'sim-added-99',
              name: 'Dr. Tariq Sheikh',
              phone: '+92 321 4455225',
              city: foundGroup.city,
              address: 'Block E, Community Hall',
              parts: nextPartsNeeded,
              joinedAt: 'Just Now',
              distanceKm: 1.4,
              trustScore: 5.0
            };
            
            setJoiningNotification(`${joins.name} joined with ${nextPartsNeeded} share(s) to complete the group sacrifice!`);
            
            setActiveUserGroup(prev => {
              if (!prev) return prev;
              const completeMembers = [...prev.members, joins];
              return {
                ...prev,
                currentParts: 7,
                members: completeMembers,
                isCompleted: true
              };
            });

            setTimeout(() => setJoiningNotification(null), 5000);
          }, 3500);
        }
        return;
      }
    }

    // Default Algorithm Matching based on selected preferences
    // Setting up our initial user as the first items in the matching group
    const initialUserMember: GroupMember = {
      id: 'user-000',
      name: formName || 'You (Verified)',
      phone: formPhone,
      city: formCity,
      address: formAddress || 'Community Site',
      parts: partsContributed,
      joinedAt: 'Just Now',
      distanceKm: 0.1,
      trustScore: 4.9
    };

    // Constructing matched items based on budget similarity
    const prematchedPool: GroupMember[] = [
      { id: 'm-p1', name: 'Zeeshan Mughal', phone: '+92 300 1155998', city: formCity, address: 'Civil Lines Road', parts: 2, joinedAt: '12 mins ago', distanceKm: 1.2, trustScore: 4.8 },
      { id: 'm-p2', name: 'Dr. Rafiya Kausar', phone: '+92 331 4433221', city: formCity, address: 'Wapda Town Enclave', parts: 1, joinedAt: '5 mins ago', distanceKm: 3.4, trustScore: 4.9 },
    ];

    // Total parts currently is user parts + pool parts
    const currentPreSum = partsContributed + 3; // 3 from prematched pools
    const remainingSeats = 7 - currentPreSum;

    const initialGroup: QurbaniGroup = {
      id: 'grp-user-match',
      animalType: prefAnimal,
      targetBudget: calculatedBudget,
      city: formCity,
      currentParts: currentPreSum,
      members: [initialUserMember, ...prematchedPool],
      isCompleted: currentPreSum >= 7
    };

    setActiveUserGroup(initialGroup);

    // If still requires people, simulate dynamic joiners after 2s and 4s
    if (initialGroup.currentParts < 7) {
      // Pre-schedule simulated user 1
      setTimeout(() => {
        setMatchingTickCount(1);
        const userParts1 = 1;
        const joiner1: GroupMember = {
          id: 'sim-added-1',
          name: 'Mansoor Al-Hassan',
          phone: '+92 321 8899112',
          city: formCity,
          address: 'Imran Arcade Sectors',
          parts: userParts1,
          joinedAt: 'Just now',
          distanceKm: 2.1,
          trustScore: 4.7
        };

        setJoiningNotification(`${joiner1.name} from ${joiner1.city} joined contributing ${userParts1} share.`);

        setActiveUserGroup(prev => {
          if (!prev) return prev;
          const currentSum = prev.currentParts + userParts1;
          const checkComplete = currentSum >= 7;
          return {
            ...prev,
            currentParts: currentSum,
            members: [...prev.members, joiner1],
            isCompleted: checkComplete
          };
        });

        setTimeout(() => setJoiningNotification(null), 3000);
      }, 3000);

      // Pre-schedule simulated user 2 to complete the 7 parts requirement
      setTimeout(() => {
        setMatchingTickCount(2);
        setActiveUserGroup(prev => {
          if (!prev) return prev;
          const needed = 7 - prev.currentParts;
          if (needed <= 0) return prev;

          const joiner2: GroupMember = {
            id: 'sim-added-2',
            name: 'Kashif Ansari',
            phone: '+92 312 4433110',
            city: formCity,
            address: 'Al-Noor Society Apartments',
            parts: needed,
            joinedAt: 'Just now',
            distanceKm: 1.8,
            trustScore: 4.6
          };

          setJoiningNotification(`🎉 Group Sacrifice Filled! ${joiner2.name} joined with ${needed} shares making the group complete!`);
          setTimeout(() => setJoiningNotification(null), 4000);

          return {
            ...prev,
            currentParts: 7,
            isCompleted: true,
            members: [...prev.members, joiner2]
          };
        });
      }, 6500);
    }
  };

  const handleRatingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHasRated(true);
  };

  const handleCreateGroupManual = () => {
    // Allows user to bypass step screen sequence
    if (!formName || !formPhone) {
      alert(lang === 'en' ? 'Please complete User Information first!' : 'براہ کرم پہلے بنیادی معلومات مکمل کریں!');
      setScreen(2);
      return;
    }
    initiateMatchingProcess();
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode ? 'bg-[#101a14] text-[#ecefed]' : 'bg-[#f4f7f5] text-slate-900'
    } flex flex-col items-center justify-start lg:justify-center p-0 sm:p-6 islamic-pattern-light relative gap-6`}>
      
      {/* Decorative desktop background ornamentals (Hidden on Mobile view) */}
      <div className="absolute top-0 inset-x-0 h-44 bg-gradient-to-b from-emerald-900/10 to-transparent pointer-events-none hidden lg:block overflow-hidden">
        <IslamicPattern className="opacity-[0.03]" />
      </div>

      {/* Desktop Branding Banner / App Header from design mockup */}
      <div className="w-full max-w-4xl z-10 hidden lg:block">
        <header className="flex items-center justify-between bg-emerald-900 text-white p-4 rounded-2xl shadow-lg border-b-4 border-amber-500">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-emerald-950" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/>
              </svg>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Qurbani <span className="text-amber-400 font-light italic">Connect</span></h1>
          </div>
          <div className="flex gap-4 text-sm font-medium">
            <button 
              onClick={() => setLang('en')} 
              className={`px-3 py-1 rounded-full border transition-all cursor-pointer ${lang === 'en' ? 'bg-amber-500 text-[#064e3b] border-amber-400 font-bold' : 'bg-emerald-800 hover:bg-emerald-700 text-white border-emerald-700'}`}
            >
              English
            </button>
            <button 
              onClick={() => setLang('ur')} 
              className={`px-3 py-1 rounded-full border transition-all cursor-pointer ${lang === 'ur' ? 'bg-amber-500 text-[#064e3b] border-amber-400 font-bold' : 'bg-emerald-800 hover:bg-emerald-700 text-white border-emerald-700'}`}
            >
              اردو
            </button>
          </div>
        </header>
      </div>

      {/* Verification OTP SMS Notification (Simulated) */}
      <OTPNotification 
        code={otpCode} 
        isVisible={otpNotificationVisible} 
        onClose={() => setOtpNotificationVisible(false)} 
      />

      {/* Main Container: Mobile phone device mockup wrapper matching design specs */}
      <div className={`w-full max-w-md bg-white dark:bg-slate-900 sm:rounded-[2.5rem] sm:border-8 sm:border-slate-805 ${
        isDarkMode ? 'shadow-[0_24px_64px_rgba(0,0,0,0.6)] border-slate-800' : 'shadow-2xl border-slate-800'
      } relative flex flex-col h-full sm:h-[780px] overflow-hidden z-10 transition-shadow duration-300`}>
        
        {/* Phone Speaker & Camera Notch Ornament from design mockup */}
        <div className="hidden sm:block absolute top-0 inset-x-0 h-6 bg-slate-805 w-32 mx-auto rounded-b-2xl z-30 shadow-sm" />

        {/* Global Nav Bar of the App / Header matching the emerald theme */}
        <header className="pt-2 sm:pt-8 pb-3 px-4 bg-emerald-900 text-white flex flex-col relative z-20 shadow-md border-b-2 border-amber-500">
          {/* Decorative geometric details */}
          <div className="absolute inset-0 bg-emerald-950 pointer-events-none opacity-40" />
          <IslamicPattern className="opacity-10" />

          {/* Controls Bar */}
          <div className="flex items-center justify-between relative z-10">
            {screen > 1 && !showAdmin ? (
              <button 
                onClick={() => setScreen(prev => Math.max(1, prev - 1))}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition active:scale-95"
                title={t.back}
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            ) : showAdmin ? (
              <button 
                onClick={() => setShowAdmin(false)}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition active:scale-95"
                title={t.back}
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            ) : (
              <div className="w-8" />
            )}

            <div className="flex flex-col items-center">
              <span className="text-xs uppercase tracking-widest font-bold text-amber-400 font-sans flex items-center gap-1">
                🕌 Qurbani <span className="text-amber-300 font-light italic">Connect</span>
              </span>
              <span className="text-[9px] text-emerald-100 opacity-80 leading-3">
                {lang === 'en' ? 'Karachi • Lahore • Islamabad' : 'کراچی • لاہور • اسلام آباد'}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Language Selection inside emulator list */}
              <button 
                onClick={toggleLanguage}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition flex items-center gap-1"
                title="Switch Language"
              >
                <Globe className="w-3.5 h-3.5" />
                <span className="text-[10px]">{t.langLabel}</span>
              </button>

              {/* Theme Selector */}
              <button 
                onClick={toggleDarkMode}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
                title={t.darkMode}
              >
                {isDarkMode ? <Sun className="w-3.5 h-3.5 text-yellow-400" /> : <Moon className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </header>

        {/* Dynamic Joiner SMS notification banner inside mobile view */}
        {joiningNotification && (
          <div className="absolute top-16 sm:top-[74px] inset-x-0 z-40 bg-amber-50 dark:bg-slate-800 text-emerald-950 dark:text-amber-100 px-3 py-2 text-[11px] font-semibold border-b border-amber-500/30 flex items-center gap-2 shadow-lg animate-bounce leading-snug">
            <span className="bg-emerald-600 text-white rounded-full p-0.5 animate-spin">❇️</span>
            <p className="flex-1">{joiningNotification}</p>
          </div>
        )}

        {/* Content Screens Container */}
        <main className={`flex-1 overflow-y-auto ${
          isDarkMode ? 'bg-slate-900 text-slate-100' : 'bg-[#fcfbf7] text-gray-800'
        } relative p-4 flex flex-col justify-between h-full`}>
          
          {/* Islamic decorative back-pattern */}
          <IslamicPattern className="opacity-[0.03]" />

          {showAdmin ? (
            /* ADMIN MODERATION SCREEN PANEL */
            <div className="flex-1">
              <ModerationPanel 
                language={lang} 
                isDark={isDarkMode} 
                onClose={() => setShowAdmin(false)} 
              />
            </div>
          ) : (
            /* REGULAR USER FLOW SCREENS */
            <div className="flex-1 flex flex-col justify-between">
              
              {/* SCREEN 1: WELCOME & ANIMAL SELECTION */}
              {screen === 1 && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="text-center py-2">
                    <span className="text-xs bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 px-3 py-1 rounded-full font-semibold inline-block">
                      ★ {lang === 'en' ? 'EID SACRIFICE ALIGNMENT' : 'عید قربانی الائنس'}
                    </span>
                    <h2 className="text-xl font-sans font-extrabold text-emerald-900 dark:text-white mt-1.5 leading-tight">
                      {t.welcomeHeading}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-gray-450 mt-1 max-w-xs mx-auto font-medium">
                      {lang === 'en' ? 'Choose your preference for matching' : 'ملاپ کے لیے ترجیح کا انتخاب کریں'}
                    </p>
                  </div>
                  
                  <IslamicBorder />

                  {/* Animal Selection List - Mockup styled */}
                  <div className="space-y-4 pt-1">
                    {/* Cow Option Button */}
                    <button
                      type="button"
                      onClick={() => setPrefAnimal('cow')}
                      className={`relative p-4 rounded-xl flex items-center gap-4 cursor-pointer text-left w-full transition-all duration-300 border-2 ${
                        prefAnimal === 'cow'
                          ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-600 shadow-sm scale-[1.02] font-semibold'
                          : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/60 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div className="text-4xl">🐄</div>
                      <div className="pr-8">
                        <h3 className={`font-bold text-sm ${prefAnimal === 'cow' ? 'text-emerald-900 dark:text-emerald-300' : 'text-slate-700 dark:text-slate-300'}`}>
                          {lang === 'en' ? 'Beef Cow / Bull' : 'گائے / بیل'}
                        </h3>
                        <p className={`text-[10px] mt-0.5 ${prefAnimal === 'cow' ? 'text-emerald-700 dark:text-emerald-400 font-medium' : 'text-slate-500 dark:text-slate-400 font-normal'}`}>
                          {lang === 'en' ? 'Groups of 7 people sharing equal parts' : '7 افراد کے درمیان برابر تقسیم'}
                        </p>
                      </div>
                      
                      {prefAnimal === 'cow' ? (
                        <div className="absolute right-4 w-5 h-5 bg-emerald-600 rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      ) : (
                        <div className="absolute right-4 w-5 h-5 border-2 border-slate-300 rounded-full"></div>
                      )}
                    </button>

                    {/* Camel Option Button */}
                    <button
                      type="button"
                      onClick={() => setPrefAnimal('camel')}
                      className={`relative p-4 rounded-xl flex items-center gap-4 cursor-pointer text-left w-full transition-all duration-300 border-2 ${
                        prefAnimal === 'camel'
                          ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-600 shadow-sm scale-[1.02] font-semibold'
                          : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/60 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div className="text-4xl">🐪</div>
                      <div className="pr-8">
                        <h3 className={`font-bold text-sm ${prefAnimal === 'camel' ? 'text-emerald-900 dark:text-emerald-300' : 'text-slate-700 dark:text-slate-300'}`}>
                          {lang === 'en' ? 'Sacrificial Camel' : 'اونٹ'}
                        </h3>
                        <p className={`text-[10px] mt-0.5 ${prefAnimal === 'camel' ? 'text-emerald-700 dark:text-emerald-400 font-medium' : 'text-slate-500 dark:text-slate-400 font-normal'}`}>
                          {lang === 'en' ? 'Noble sacrificial Camel (7 equal sections)' : 'بابرکت صحرائی اونٹ (7 برابر حصے)'}
                        </p>
                      </div>

                      {prefAnimal === 'camel' ? (
                        <div className="absolute right-4 w-5 h-5 bg-emerald-600 rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full font-bold"></div>
                        </div>
                      ) : (
                        <div className="absolute right-4 w-5 h-5 border-2 border-slate-300 rounded-full"></div>
                      )}
                    </button>
                  </div>

                  {/* Eid-ul-Adha Context banner info */}
                  <div className="p-3.5 rounded-2xl bg-amber-50/65 dark:bg-amber-950/10 border border-amber-200/35 text-[11px] text-amber-900 dark:text-amber-200 leading-relaxed flex items-start gap-2.5">
                    <span className="text-lg">🕌</span>
                    <div>
                      <p className="font-bold">{lang === 'en' ? 'Did you know?' : 'کیا آپ جانتے ہیں؟'}</p>
                      <p className="mt-0.5 opacity-90">
                        {lang === 'en' 
                          ? 'Under Islamic jurisprudence rules, up to seven people may jointly share one large animal (cow or camel) for Eid Qurbani sacrifices.' 
                          : 'شرعی احکامات کے مطابق، عید الاضحیٰ کے موقع پر گائے، بیل یا اونٹ کی قربانی میں زیادہ سے زیادہ سات افراد شریک ہو سکتے ہیں۔'}
                      </p>
                    </div>
                  </div>

                  {/* Primary Continue Button */}
                  <div className="pt-2">
                    <button
                      onClick={() => setScreen(2)}
                      className="w-full py-4 px-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl shadow-md flex items-center justify-center gap-2 transition duration-200 active:scale-95 cursor-pointer text-sm"
                    >
                      <span>{t.continue}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* SCREEN 2: USER INFORMATION */}
              {screen === 2 && (
                <div className="space-y-4 animate-fadeIn">
                  <div>
                    <h2 className="text-lg font-serif font-bold text-islamic-green-800 dark:text-white">
                      {t.userInfoHeading}
                    </h2>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {t.userInfoSub}
                    </p>
                  </div>

                  <IslamicBorder />

                  <div className="space-y-3">
                    {/* Name Input */}
                    <div>
                      <label className="block text-[11px] font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider mb-1">
                        {t.fullName}
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                        <input
                          type="text"
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder={t.fullNamePlaceholder}
                          className={`w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border focus:outline-none focus:ring-1 ${
                            isDarkMode 
                              ? 'bg-slate-800 border-slate-700 text-white focus:ring-islamic-gold-500' 
                              : 'bg-white border-gray-200 text-gray-850 focus:ring-islamic-green-600'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Phone input and OTP verified logic */}
                    <div>
                      <label className="block text-[11px] font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider mb-1">
                        {t.phone} <span className="text-red-500">*</span>
                      </label>
                      <div className="relative flex gap-2">
                        <div className="relative flex-1">
                          <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                          <input
                            type="tel"
                            value={formPhone}
                            onChange={(e) => setFormPhone(e.target.value)}
                            placeholder={t.phonePlaceholder}
                            disabled={otpVerified}
                            className={`w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border focus:outline-none focus:ring-1 ${
                              otpVerified 
                                ? 'bg-emerald-50/50 border-emerald-300 text-emerald-800'
                                : isDarkMode 
                                  ? 'bg-slate-800 border-slate-700 text-white focus:ring-islamic-gold-500' 
                                  : 'bg-white border-gray-200 text-gray-800 focus:ring-islamic-green-600'
                            }`}
                          />
                        </div>

                        {!otpVerified && (
                          <button
                            type="button"
                            onClick={handleSendOtp}
                            className="bg-islamic-green-600 hover:bg-islamic-green-700 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl transition shadow-sm active:scale-95"
                          >
                            {otpSent ? (lang === 'en' ? 'Resend' : 'دوبارہ بھیجیں') : (lang === 'en' ? 'Send OTP' : 'او ٹی پی بھیجیں')}
                          </button>
                        )}
                      </div>

                      {/* Display warning to user in live preview */}
                      <p className="text-[9px] text-gray-400 mt-1">
                        {lang === 'en' 
                          ? 'Demo system: Any 4-digit code works. Tip: notification panel mockup at top has code.'
                          : 'ڈیمو سسٹم: کوئی بھی 4 ہندسوں کا کوڈ کام کرے گا۔ موبائل نوٹیفکیشن میں کوڈ دیا گیا ہے۔'}
                      </p>
                    </div>

                    {/* OTP Entry verification code box */}
                    {otpSent && !otpVerified && (
                      <div className="p-3 rounded-2xl bg-islamic-gold-50/50 dark:bg-slate-800/60 border border-islamic-gold-500/20 mt-2 space-y-2 animate-slideDown">
                        <span className="block text-[10px] font-bold text-islamic-green-800 dark:text-islamic-gold-500 flex items-center gap-1">
                          <Lock className="w-3 h-3" />
                          {t.otpTitle}
                        </span>
                        <p className="text-[10px] text-gray-500">{t.otpSub}</p>
                        
                        <div className="flex gap-2">
                          <input
                            type="text"
                            maxLength={4}
                            value={otpInput}
                            onChange={(e) => setOtpInput(e.target.value)}
                            placeholder="e.g. 7860"
                            className={`w-28 text-center text-md tracking-widest font-bold font-mono py-1 rounded-lg border focus:outline-none ${
                              isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-gray-300 text-gray-800'
                            }`}
                          />
                          <button
                            type="button"
                            onClick={handleVerifyOtp}
                            className="flex-1 py-1 px-3 bg-islamic-gold-500 hover:bg-islamic-gold-600 text-white text-xs font-bold rounded-lg shadow-sm transition active:scale-95"
                          >
                            {t.verifyOtp}
                          </button>
                        </div>
                        {otpError && (
                          <p className="text-[9px] text-red-500 flex items-center gap-1 font-semibold">
                            ⚠️ {lang === 'en' ? 'Incorrect verification code. Please try again or type 7860.' : 'غلط تصدیقی کوڈ۔ کوڈ 7860 بھی قابلِ استعمال ہے۔'}
                          </p>
                        )}
                      </div>
                    )}

                    {otpVerified && (
                      <div className="flex items-center gap-2 p-2 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/40 rounded-xl text-emerald-800 dark:text-emerald-300 text-xs font-semibold animate-pulse">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>{t.otpMatchedSuccess}</span>
                      </div>
                    )}

                    {/* City Selection */}
                    <div>
                      <label className="block text-[11px] font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider mb-1">
                        {t.city}
                      </label>
                      <select
                        value={formCity}
                        onChange={(e) => setFormCity(e.target.value)}
                        className={`w-full px-3 py-2 text-xs rounded-xl border focus:outline-none focus:ring-1 ${
                          isDarkMode 
                            ? 'bg-slate-800 border-slate-700 text-white focus:ring-islamic-gold-500' 
                            : 'bg-white border-gray-200 text-gray-850 focus:ring-islamic-green-600'
                        }`}
                      >
                        {cities.map((city) => (
                          <option key={city} value={city}>{city}</option>
                        ))}
                      </select>
                    </div>

                    {/* Address Selection */}
                    <div>
                      <label className="block text-[11px] font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider mb-1">
                        {t.address}
                      </label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                        <input
                          type="text"
                          value={formAddress}
                          onChange={(e) => setFormAddress(e.target.value)}
                          placeholder={t.addressPlaceholder}
                          className={`w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border focus:outline-none focus:ring-1 ${
                            isDarkMode 
                              ? 'bg-slate-800 border-slate-700 text-white' 
                              : 'bg-white border-gray-200 text-gray-855'
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit User Details to Screen 3 */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (!formName) {
                          alert(lang === 'en' ? 'Please supply your full name first.' : 'براہ کرم سب سے پہلے اپنا پورا نام درج کریں۔');
                          return;
                        }
                        if (!otpVerified) {
                          alert(lang === 'en' ? 'Kindly verify your phone number via OTP code first.' : 'براہ کرم پہلے او ٹی پی کوڈ کے ذریعے اپنے فون نمبر کی تصدیق کریں۔');
                          return;
                        }
                        setScreen(3);
                      }}
                      className="w-full py-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl shadow-md flex items-center justify-center gap-2 transition duration-200 active:scale-95 cursor-pointer text-sm font-semibold"
                    >
                      <span>{t.next}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* SCREEN 3: PARTS & BUDGET SELECTION */}
              {screen === 3 && (
                <div className="space-y-4 animate-fadeIn">
                  <div>
                    <h2 className="text-lg font-serif font-bold text-emerald-900 dark:text-white">
                      {t.partsHeading}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {t.partsSub}
                    </p>
                  </div>

                  <IslamicBorder />

                  {/* Part Contribution Selector buttons */}
                  <div>
                    <label className="block text-[11px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider mb-2">
                      {lang === 'en' ? 'Parts Contribution' : 'حصہ داری کا تناسب'}
                    </label>
                    <div className="flex justify-between mt-2">
                      {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setPartsContributed(num)}
                          className={`w-10 h-10 flex items-center justify-center rounded-lg font-bold transition duration-150 active:scale-95 ${
                            partsContributed === num
                              ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300 border-2 border-emerald-605'
                              : 'bg-slate-50 dark:bg-slate-800 text-slate-400 border border-slate-100/30 hover:bg-slate-100'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget Per Part */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[11px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider mb-2">
                        {t.budgetPerPart}
                      </label>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        {[25000, 35000, 45000].map((budget) => (
                          <button
                            key={budget}
                            type="button"
                            onClick={() => {
                              setSelectedBudget(budget);
                              setCustomBudget('');
                            }}
                            className={`py-2 text-sm font-medium rounded-lg transition duration-150 active:scale-95 ${
                              selectedBudget === budget && !customBudget
                                ? 'bg-emerald-600 text-white shadow-sm'
                                : 'bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-300 border border-slate-100/35 hover:bg-slate-100/55'
                            }`}
                          >
                            {budget.toLocaleString()} PKR
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedBudget(0);
                            setCustomBudget('32000');
                          }}
                          className={`py-2 text-sm font-medium rounded-lg transition duration-150 active:scale-95 ${
                            customBudget
                              ? 'bg-emerald-650 text-white shadow-sm font-bold'
                              : 'bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-350 border border-slate-100/35 hover:bg-slate-105'
                          }`}
                        >
                          {lang === 'en' ? 'Custom' : 'اپنی پسند'}
                        </button>
                      </div>
                    </div>

                    {/* Custom budget input if selected */}
                    {customBudget !== undefined && selectedBudget === 0 && (
                      <div className="animate-slideDown">
                        <label className="block text-[10px] font-semibold text-slate-400 mb-1">
                          {t.customBudgetLabel}
                        </label>
                        <div className="relative">
                          <DollarSign className="w-4 h-4 text-emerald-650 absolute left-3 top-2.5" />
                          <input
                            type="number"
                            value={customBudget}
                            onChange={(e) => {
                              setCustomBudget(e.target.value);
                              setSelectedBudget(0);
                            }}
                            placeholder={t.customBudgetPlaceholder}
                            className={`w-full pl-8 pr-4 py-2.5 text-xs rounded-xl border focus:outline-none focus:ring-1 ${
                              isDarkMode 
                                ? 'bg-slate-800 border-slate-705 text-white' 
                                : 'bg-white border-gray-250 text-gray-800'
                            }`}
                          />
                        </div>
                      </div>
                    )}

                    {/* Auto calculate Receipt Card styled perfectly like Design mockup */}
                    <div className="p-4 bg-amber-50 dark:bg-amber-950/20 rounded-xl border border-amber-205 dark:border-amber-900/30">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-amber-805 dark:text-amber-200 font-bold uppercase tracking-wider">
                          {lang === 'en' ? 'Estimated Total' : 'کل متوقع بجٹ'}
                        </span>
                        <span className="text-lg font-bold text-amber-900 dark:text-amber-400 italic underline decoration-amber-300">
                          PKR {totalCost.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Submit stage selection */}
                  <div className="pt-2 select-none">
                    <button
                      type="button"
                      onClick={() => setScreen(4)}
                      className="w-full py-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-md transition duration-205 active:scale-95 cursor-pointer text-sm font-semibold animate-pulse"
                    >
                      <span>{lang === 'en' ? 'Find Partners' : 'شراکت دار تلاش کریں'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* SCREEN 4: DISTANCE PREFERENCE */}
              {screen === 4 && (
                <div className="space-y-4 animate-fadeIn">
                  <div>
                    <h2 className="text-lg font-serif font-bold text-islamic-green-800 dark:text-white">
                      {t.distanceHeading}
                    </h2>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {t.distanceSub}
                    </p>
                  </div>

                  <IslamicBorder />

                  {/* Distance choices */}
                  <div className="space-y-2">
                    {(['1km', '5km', '10km', 'city', 'country'] as const).map((dist) => (
                      <button
                        key={dist}
                        type="button"
                        onClick={() => setDistancePref(dist)}
                        className={`w-full p-3 rounded-xl border text-left text-xs font-bold transition flex items-center justify-between active:scale-98 ${
                          distancePref === dist
                            ? 'border-islamic-gold-500 bg-islamic-green-50/30 dark:bg-emerald-950/20 text-[#144f3b] dark:text-islamic-gold-500 shadow-sm'
                            : 'border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-800/40 text-gray-600'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Compass className={`w-4 h-4 ${distancePref === dist ? 'text-islamic-gold-500 animate-spin-slow' : 'text-gray-400'}`} />
                          <span>{t.distanceOptions[dist]}</span>
                        </div>
                        {distancePref === dist && <Check className="w-4 h-4 text-islamic-gold-500" />}
                      </button>
                    ))}
                  </div>

                  {/* Map simulation graphic panel */}
                  <div className="h-28 bg-[#ece9de] dark:bg-slate-950 relative overflow-hidden rounded-2xl border border-gray-200/50 shadow-inner flex items-center justify-center">
                    
                    {/* Simulated pulse sonar */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full border border-islamic-green-600/30 animate-ping absolute" />
                      <div className="w-32 h-32 rounded-full border border-islamic-green-600/20 animate-ping absolute" />
                    </div>

                    <IslamicPattern className="opacity-10" />

                    {/* Simulated Maps pins */}
                    <div className="absolute z-10 flex flex-col items-center">
                      <span className="p-1.5 bg-islamic-green-700 text-white rounded-full shadow-lg relative animate-bounce animate-duration-1000">
                        <MapPin className="w-3.5 h-3.5" />
                        <span className="absolute -top-1 -right-1 flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                      </span>
                      <span className="text-[8px] font-bold bg-white/90 text-gray-800 px-1.5 py-0.2 rounded mt-0.5 shadow-sm border border-gray-200">
                        {formName || 'You'}
                      </span>
                    </div>

                    {/* Secondary pin nearby */}
                    <div className="absolute top-6 left-1/4 z-10 opacity-70 scale-90 flex items-center gap-1 p-1 bg-white dark:bg-slate-950 rounded-lg shadow-sm">
                      <span className="text-emerald-600">🐄</span>
                      <span className="text-[7px] font-bold">1.2km</span>
                    </div>
                    {/* Camel pin nearby */}
                    <div className="absolute bottom-5 right-1/4 z-10 opacity-70 scale-90 flex items-center gap-1 p-1 bg-white dark:bg-slate-950 rounded-lg shadow-sm">
                      <span className="text-amber-600">🐪</span>
                      <span className="text-[7px] font-bold">3.4km</span>
                    </div>

                    {/* Signal status overlay */}
                    <div className="absolute bottom-1 right-2 bg-islamic-green-700 text-white text-[8px] font-bold tracking-widest px-2 py-0.5 rounded uppercase">
                      📡 Matching Engaged
                    </div>
                  </div>

                  {/* High Density availability indicator gauge */}
                  <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/10 border border-emerald-250/30 rounded-xl text-emerald-800 dark:text-emerald-300 text-[11px] flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-islamic-gold-500 animate-pulse flex-shrink-0" />
                    <div>
                      <span className="font-bold">{t.estimatedDensityName}: </span>
                      <span className="opacity-90">{t.densityHigh} ({formCity}).</span>
                    </div>
                  </div>

                  {/* Matching launch CTA buttons */}
                  <div className="space-y-2">
                    <button
                      onClick={() => initiateMatchingProcess()}
                      className="w-full py-3 px-4 rounded-xl bg-islamic-green-800 hover:bg-islamic-green-700 text-white font-extrabold text-sm tracking-wide shadow-md transition-all flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-islamic-gold-500" />
                      <span>{lang === 'en' ? 'Form Match Group Now' : 'قربانی گروپ میچنگ شروع کریں'}</span>
                    </button>

                    {/* Browsing alternative manual groups list */}
                    <div className="text-center pt-2 select-none">
                      <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-2">
                        {t.orBrowseText}
                      </p>
                      
                      <div className="space-y-1.5 max-h-24 overflow-y-auto pr-1">
                        {customBrowseGroups
                          .filter(g => g.city.toLowerCase() === formCity.toLowerCase())
                          .map((g) => (
                            <button
                              key={g.id}
                              onClick={() => initiateMatchingProcess(g.id)}
                              className="w-full p-2 bg-white dark:bg-slate-800/60 hover:bg-islamic-green-50/40 border border-gray-100 dark:border-slate-800 rounded-xl flex items-center justify-between text-left text-[10px] font-bold transition-all"
                            >
                              <div className="flex items-center gap-2">
                                <span className="text-sm">{g.animalType === 'cow' ? '🐄' : '🐪'}</span>
                                <div>
                                  <p>{g.animalType === 'cow' ? 'Cow Group' : 'Camel Group'} • {g.city}</p>
                                  <p className="text-[8px] text-gray-400 font-normal">Target: PKR {g.targetBudget.toLocaleString()} /part</p>
                                </div>
                              </div>
                              <span className="text-islamic-green-700 dark:text-islamic-gold-500 bg-islamic-green-100/40 dark:bg-slate-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                                {g.currentParts}/7 Filled <ChevronRight className="w-2.5 h-2.5" />
                              </span>
                            </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SCREEN 5: GROUP MATCHING DASHBOARD */}
              {screen === 5 && activeUserGroup && (
                <div className="space-y-4 animate-fadeIn">
                  
                  {/* Matching Status Heading info */}
                  <div className="bg-white dark:bg-slate-800 rounded-2xl p-3 border border-gray-100 dark:border-slate-850 shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className="text-[9px] uppercase tracking-widest font-extrabold text-islamic-gold-500 font-serif">
                          Group ID: {activeUserGroup.id} • {activeUserGroup.animalType.toUpperCase()}
                        </span>
                        <h2 className="text-sm font-bold text-[#144f3b] dark:text-white">
                          {activeUserGroup.isCompleted ? t.groupComplete : t.groupIncomplete}
                        </h2>
                      </div>
                      <span className="text-xs bg-islamic-green-100 dark:bg-slate-700 text-islamic-green-800 dark:text-islamic-gold-100 px-2.5 py-0.5 rounded-full font-extrabold">
                        {activeUserGroup.currentParts}/7 Parts
                      </span>
                    </div>

                    {/* Matching progress bar */}
                    <div className="w-full h-3 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden relative shadow-inner">
                      <div 
                        className="h-full bg-gradient-to-r from-islamic-green-600 via-islamic-green-700 to-islamic-gold-500 transition-all duration-1000 shadow-md"
                        style={{ width: `${(activeUserGroup.currentParts / 7) * 100}%` }}
                      >
                        <div className="absolute inset-0 bg-white/10 flex items-center justify-center text-[7px]" />
                      </div>
                    </div>

                    {/* Small searching tag if incomplete */}
                    {!activeUserGroup.isCompleted && (
                      <div className="mt-2.5 flex items-center gap-1.5 text-[9px] text-[#cca53d] font-bold animate-pulse">
                        <Clock className="w-3.5 h-3.5 animate-spin" />
                        <span>{t.searchingText}</span>
                      </div>
                    )}
                  </div>

                  {/* UNLOCKED PHONE NUMBERS WARNING */}
                  {activeUserGroup.isCompleted ? (
                    <div className="bg-emerald-50 dark:bg-slate-800/50 p-3 rounded-2xl border border-emerald-300/30 text-[11px] text-[#1c3d2f] dark:text-emerald-300 leading-snug">
                      <p className="font-bold flex items-center gap-1.5">
                        <Shield className="w-4 h-4 text-[#cca53d] animate-pulse" />
                        {lang === 'en' ? 'Sacrifice Group Unlocked!' : 'قربانی گروپ کا ڈیٹا انلاک ہوگیا!'}
                      </p>
                      <p className="mt-1 font-medium opacity-90">{t.contactTitle}</p>
                    </div>
                  ) : (
                    <div className="bg-amber-50 dark:bg-slate-800/50 p-3 rounded-2xl border border-amber-250/30 text-[10px] text-amber-900 dark:text-amber-300 leading-snug flex items-start gap-1.5">
                      <Lock className="w-4 h-4 text-[#cca53d] mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold">{lang === 'en' ? 'Safe Coordination Contact Locks' : 'حفاظتی تال تال میل'}</p>
                        <p className="opacity-90">
                          {lang === 'en' 
                            ? "Phone numbers of participants are locked and hidden for network safety. They will automatically be fully visible to all members once 7/7 shares are completed!"
                            : "شرکاء کے فون نمبرز راز داری کے لیے مخفی ہیں۔ 7/7 حصے مکمل ہونے پر فون نمبرز خود بخود انلاک ہو جائیں گے!"}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* TABS SELECTOR: Members vs Chat */}
                  <div className="grid grid-cols-2 gap-1.5 bg-black/[0.03] dark:bg-white/5 p-1 rounded-xl">
                    <button
                      onClick={() => setSimulateProgressDelay(true)}
                      className={`py-1 text-[11px] font-bold rounded-lg transition ${
                        simulateProgressDelay
                          ? 'bg-islamic-green-700 text-white shadow-sm'
                          : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
                      }`}
                    >
                      👥 {lang === 'en' ? 'Group Partners' : 'شرکاء کی فہرست'}
                    </button>
                    <button
                      onClick={() => setSimulateProgressDelay(false)}
                      className={`py-1 text-[11px] font-bold rounded-lg transition ${
                        !simulateProgressDelay
                          ? 'bg-islamic-green-700 text-white shadow-sm'
                          : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
                      }`}
                    >
                      💬 {lang === 'en' ? 'Live Group Chat' : 'لائیو گروپ چیٹ'}
                    </button>
                  </div>

                  {/* RENDER ACTIVE TAB */}
                  {simulateProgressDelay ? (
                    /* PARTNER DIRECTORY / DETAIL LIST */
                    <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                      {activeUserGroup.members.map((member, idx) => {
                        const isSelf = member.id === 'user-000';
                        const ratingsScore = member.trustScore;

                        return (
                          <div
                            key={member.id}
                            className={`p-3 rounded-2xl border transition-all ${
                              isSelf
                                ? 'bg-islamic-green-50/20 dark:bg-slate-800/40 border-islamic-gold-500/20'
                                : 'bg-white dark:bg-slate-850/60 border-gray-100 dark:border-slate-800'
                            }`}
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex gap-2">
                                <div className="w-7 h-7 bg-islamic-gold-100 dark:bg-slate-700 rounded-full flex items-center justify-center text-[10px] text-[#144f3b] font-bold font-mono">
                                  # {idx + 1}
                                </div>
                                <div className="leading-tight">
                                  <h4 className="text-xs font-bold text-gray-800 dark:text-gray-100 flex items-center gap-1">
                                    {member.name} {isSelf && <span className="text-[9px] bg-islamic-green-600 text-white px-1.5 rounded font-normal font-sans">You</span>}
                                  </h4>
                                  <p className="text-[9px] text-gray-400 mt-0.5 mt-1 font-mono">
                                    {member.city} ({member.address})
                                  </p>
                                </div>
                              </div>
                              <div className="text-right">
                                <span className="inline-block text-[10px] bg-islamic-green-100 dark:bg-slate-800 text-islamic-green-800 dark:text-islamic-gold-500 font-extrabold px-2 py-0.5 rounded-full">
                                  {member.parts} {member.parts === 1 ? 'Share' : 'Shares'}
                                </span>
                                <div className="flex items-center gap-1 justify-end mt-1 text-[8px] text-gray-500 dark:text-gray-400">
                                  <Star className="w-2.5 h-2.5 fill-islamic-gold-500 stroke-islamic-gold-500" />
                                  <span>{ratingsScore}</span>
                                </div>
                              </div>
                            </div>

                            {/* Unlocked Contact coordinates actions */}
                            {activeUserGroup.isCompleted ? (
                              <div className="mt-3.5 flex gap-2 border-t border-dashed border-gray-100 dark:border-slate-800/60 pt-2.5 justify-end">
                                <a
                                  href={`tel:${member.phone.replace(/\s+/g, '')}`}
                                  className="flex items-center gap-1.5 text-[10px] bg-islamic-green-600 hover:bg-islamic-green-700 text-white font-bold px-3 py-1.5 rounded-xl shadow-sm transition active:scale-95"
                                >
                                  <Phone className="w-3 h-3" />
                                  <span>{t.callText}</span>
                                </a>
                                <a
                                  href={`https://wa.me/${member.phone.replace(/[+\s]/g, '')}?text=Assalamu%20Alaikum%20brother%20I%20am%20your%2520Qurbani%20share%20partner`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-1.5 text-[10px] bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-xl shadow-sm transition active:scale-95"
                                >
                                  <span className="text-xs">💬</span>
                                  <span>{t.whatsappText}</span>
                                </a>
                              </div>
                            ) : (
                              <div className="mt-2.5 text-[9px] text-[#cca53d] font-bold flex items-center gap-1 bg-amber-500/5 px-2 py-1 rounded-lg">
                                <Lock className="w-2.5 h-2.5" />
                                <span>{lang === 'en' ? 'Phone digits hidden' : 'نمبر مخفی ہے'}</span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    /* ACTIVE INTERACTIVE CHAT PLATFORM */
                    <ChatSection 
                      currentUserId="user-000" 
                      currentUserName={formName || 'You'} 
                      language={lang} 
                      isDark={isDarkMode}
                      members={activeUserGroup.members} 
                    />
                  )}

                  {/* TRUST feedback system when completed */}
                  {activeUserGroup.isCompleted && (
                    <div className="p-3 bg-white dark:bg-slate-850 rounded-2xl border border-gray-100 dark:border-slate-800 space-y-2 mt-2">
                      <h4 className="text-xs font-bold text-islamic-green-800 dark:text-islamic-gold-500 flex items-center gap-1 font-serif">
                        <Star className="w-4 h-4 text-islamic-gold-500 fill-islamic-gold-500" />
                        {t.ratingReviewHeading}
                      </h4>
                      <p className="text-[10px] text-gray-500">{t.ratePrompt}</p>

                      {hasRated ? (
                        <div className="text-[10px] text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-slate-800 p-2 rounded-xl text-center font-bold">
                          🤝 {lang === 'en' ? 'JazakAllah Khair! Rating recorded to assist community trust.' : 'جزاک اللہ خیر! رائے ہمارے مانیٹرنگ ریکارڈ میں درج کر لی گئی ہے۔'}
                        </div>
                      ) : (
                        <form onSubmit={handleRatingSubmit} className="space-y-2 pt-1">
                          <div className="flex gap-1.5">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <button
                                key={s}
                                type="button"
                                onClick={() => setStars(s)}
                                className="focus:outline-none transition active:scale-110"
                              >
                                <Star className={`w-4 h-4 ${stars >= s ? 'text-islamic-gold-500 fill-islamic-gold-500' : 'text-gray-300'}`} />
                              </button>
                            ))}
                          </div>
                          <div className="flex gap-1.5">
                            <input
                              type="text"
                              value={userComment}
                              onChange={(e) => setUserComment(e.target.value)}
                              placeholder={lang === 'en' ? 'e.g. Cooperative partners, halal coordination!' : 'مثال: بہت معاون اور وقت کے پابند ساتھی!'}
                              className={`flex-1 text-[10px] px-2 py-1.5 rounded-lg border focus:outline-none ${
                                isDarkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-gray-50 border-gray-200 text-gray-800'
                              }`}
                            />
                            <button
                              type="submit"
                              className="px-3 bg-islamic-green-700 hover:bg-islamic-green-600 text-[10px] text-white font-bold rounded-lg transition"
                            >
                              {t.submittingBtn}
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  )}

                  {/* Reset/New Group Search button */}
                  <div className="pt-1 select-none">
                    <button
                      onClick={() => {
                        setActiveUserGroup(null);
                        setScreen(1);
                      }}
                      className="w-full py-2.5 text-xs text-gray-500 dark:text-gray-400 font-bold border border-gray-200 dark:border-slate-800 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition flex items-center justify-center gap-1 active:scale-95"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>{lang === 'en' ? 'Leave Group / Restart matching' : 'نیا گروپ میچنگ شروع کریں'}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* FOOTER METADATA SECURITY SIGNATURE */}
              <footer className="mt-4 pt-3.5 border-t border-gray-100 dark:border-slate-800 text-center space-y-2">
                <span className="text-[9px] font-bold text-gray-400 bg-black/[0.02] dark:bg-white/5 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  🔒 {t.userStatusVerified}
                </span>
                <p className="text-[8px] text-gray-400 dark:text-gray-500 leading-normal italic px-4">
                  {t.termsAndCond}
                </p>

                {/* Optional Admin Moderator entry trigger button */}
                <div className="flex justify-center pt-1 inline-block">
                  <button
                    onClick={() => setShowAdmin(true)}
                    className="text-[9px] font-bold text-islamic-gold-600 dark:text-islamic-gold-500 hover:underline flex items-center gap-1 active:scale-95 bg-black/5 dark:bg-slate-850 px-2.5 py-1 rounded-lg shadow-sm"
                  >
                    <Shield className="w-2.5 h-2.5" />
                    {t.adminModeratorBtn}
                  </button>
                </div>
              </footer>
            </div>
          )}

        </main>
      </div>

      {/* Elegant informative guidelines in sidebar layout on wider monitors */}
      <div className="mt-6 w-full max-w-md bg-[#144f3b] text-[#f7fdfb] p-5 rounded-[24px] border border-islamic-gold-500/20 shadow-md space-y-3 hidden flex-col lg:flex relative overflow-hidden">
        <IslamicPattern className="opacity-10" />
        <h3 className="text-sm font-bold font-serif text-islamic-gold-500 flex items-center gap-2">
          🌙 {lang === 'en' ? 'Community Sacrifice Rulebook' : 'کمیونٹی قربانی شرعی اصول'}
        </h3>
        <ul className="text-xs space-y-2 text-[#dbf1e9] leading-relaxed list-disc list-inside">
          <li>
            <strong>{lang === 'en' ? 'Co-sacrifice rules' : 'شراکت کے اصول'}:</strong> {lang === 'en' ? 'Cow and camel represents seven equal portions of individuals.' : 'ایک بڑے جانور (گائے/اونٹ) میں زیادہ سے زیادہ 7 افراد حصہ دار ہو سکتے ہیں۔'}
          </li>
          <li>
            <strong>{lang === 'en' ? 'Matching engine' : 'تال میل الگورتھم'}:</strong> {lang === 'en' ? 'Aligns partners sharing a mutual city and budget coordinates.' : 'یہ ایپ قریبی محل وقوع، منڈی بجٹ اور پسندیدہ جانور کی بنیاد پر جوڑ بناتی ہے۔'}
          </li>
          <li>
            <strong>{lang === 'en' ? 'No transactions' : 'ادائیگیوں کے بارے میں'}:</strong> {lang === 'en' ? 'This system never coordinates or takes payments. Direct communication is achieved.' : 'سسٹم کسی رقم کا مطالبہ نہیں کرتا۔ حصہ دار منڈی جا کر بقایا معاملات خود طے کرتے ہیں۔'}
          </li>
        </ul>
      </div>

    </div>
  );
}
