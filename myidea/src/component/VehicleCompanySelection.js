import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './AutoHubLogin.css';

const VehicleCompanySelection = () => {
    const [selectedCompany, setSelectedCompany] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [currentLanguage, setCurrentLanguage] = useState('en');
    const [vehicleType, setVehicleType] = useState('');
    const [fuelType, setFuelType] = useState('');
    const navigate = useNavigate();
    const location = useLocation();

    // Vehicle companies data with translations
    const languages = {
        'en': { 
            name: 'English', 
            nativeName: 'English',
            translations: {
                title: 'Select Vehicle Company',
                subtitle: 'Choose your vehicle manufacturer',
                continueBtn: 'Continue',
                contactSupport: "Can't find your company?",
                contactLink: 'Contact support',
                backBtn: 'Back',
                companies: {
                    'tata': { name: 'Tata Motors', description: 'Indian Automotive' },
                    'mahindra': { name: 'Mahindra', description: 'Utility Vehicles' },
                    'maruti': { name: 'Maruti Suzuki', description: 'Cars & Small Vehicles' },
                    'hyundai': { name: 'Hyundai', description: 'Korean Automaker' },
                    'honda': { name: 'Honda', description: 'Japanese Automaker' },
                    'toyota': { name: 'Toyota', description: 'Japanese Vehicles' },
                    'ford': { name: 'Ford', description: 'American Automaker' },
                    'hero': { name: 'Hero MotoCorp', description: 'Two Wheelers' },
                    'bajaj': { name: 'Bajaj Auto', description: 'Two & Three Wheelers' },
                    'tvs': { name: 'TVS Motor', description: 'Two Wheelers' },
                    'ashok': { name: 'Ashok Leyland', description: 'Commercial Vehicles' },
                    'eicher': { name: 'Eicher Motors', description: 'Commercial Vehicles' }
                }
            }
        },
        'hi': { 
            name: 'Hindi', 
            nativeName: 'हिन्दी',
            translations: {
                title: 'वाहन कंपनी चुनें',
                subtitle: 'अपना वाहन निर्माता चुनें',
                continueBtn: 'जारी रखें',
                contactSupport: "आपकी कंपनी नहीं मिल रही?",
                contactLink: 'सहायता से संपर्क करें',
                backBtn: 'पीछे',
                companies: {
                    'tata': { name: 'टाटा मोटर्स', description: 'भारतीय ऑटोमोटिव' },
                    'mahindra': { name: 'महिंद्रा', description: 'यूटिलिटी वाहन' },
                    'maruti': { name: 'मारुति सुजुकी', description: 'कारें और छोटे वाहन' },
                    'hyundai': { name: 'हुंडई', description: 'कोरियाई ऑटोमेकर' },
                    'honda': { name: 'होंडा', description: 'जापानी ऑटोमेकर' },
                    'toyota': { name: 'टोयोटा', description: 'जापानी वाहन' },
                    'ford': { name: 'फोर्ड', description: 'अमेरिकी ऑटोमेकर' },
                    'hero': { name: 'हीरो मोटोकॉर्प', description: 'दोपहिया वाहन' },
                    'bajaj': { name: 'बजाज ऑटो', description: 'दो और तीन पहिया' },
                    'tvs': { name: 'टीवीएस मोटर', description: 'दोपहिया वाहन' },
                    'ashok': { name: 'अशोक लेलैंड', description: 'व्यावसायिक वाहन' },
                    'eicher': { name: 'ऐचर मोटर्स', description: 'व्यावसायिक वाहन' }
                }
            }
        },
        'bn': { 
            name: 'Bengali', 
            nativeName: 'বাংলা',
            translations: {
                title: 'গাড়ির কোম্পানি নির্বাচন করুন',
                subtitle: 'আপনার গাড়ি প্রস্তুতকারক চয়ন করুন',
                continueBtn: 'চালিয়ে যান',
                contactSupport: "আপনার কোম্পানি খুঁজে পাচ্ছেন না?",
                contactLink: 'সহায়তা সাথে যোগাযোগ করুন',
                backBtn: 'পিছনে',
                companies: {
                    'tata': { name: 'টাটা মোটরস', description: 'ভারতীয় অটোমোটিভ' },
                    'mahindra': { name: 'মহিন্দ্রা', description: 'ইউটিলিটি যানবাহন' },
                    'maruti': { name: 'মারুতি সুজুকি', description: 'গাড়ি ও ছোট যানবাহন' },
                    'hyundai': { name: 'হুন্ডাই', description: 'কোরিয়ান অটোমেকার' },
                    'honda': { name: 'হোন্ডা', description: 'জাপানী অটোমেকার' },
                    'toyota': { name: 'টয়োটা', description: 'জাপানী যানবাহন' },
                    'ford': { name: 'ফোর্ড', description: 'আমেরিকান অটোমেকার' },
                    'hero': { name: 'হিরো মোটোকর্প', description: 'দুই চাকার যান' },
                    'bajaj': { name: 'বাজাজ অটো', description: 'দুই ও তিন চাকার যান' },
                    'tvs': { name: 'টিভিএস মোটর', description: 'দুই চাকার যান' },
                    'ashok': { name: 'অশোক লেল্যান্ড', description: 'বাণিজ্যিক যানবাহন' },
                    'eicher': { name: 'এইচার মোটরস', description: 'বাণিজ্যিক যানবাহন' }
                }
            }
        }
    };

    const companies = [
        { id: 'tata', icon: '🚗', category: 'all' },
        { id: 'mahindra', icon: '🚙', category: 'all' },
        { id: 'maruti', icon: '🚘', category: 'cars' },
        { id: 'hyundai', icon: '🚗', category: 'cars' },
        { id: 'honda', icon: '🏍️', category: 'all' },
        { id: 'toyota', icon: '🚙', category: 'cars' },
        { id: 'ford', icon: '🚗', category: 'cars' },
        { id: 'hero', icon: '🏍️', category: '2wheeler' },
        { id: 'bajaj', icon: '🛵', category: '2wheeler' },
        { id: 'tvs', icon: '🏍️', category: '2wheeler' },
        { id: 'ashok', icon: '🚛', category: 'commercial' },
        { id: 'eicher', icon: '🚚', category: 'commercial' }
    ];

    // Get parameters from URL
    useEffect(() => {
        const urlParams = new URLSearchParams(location.search);
        const vehicle = urlParams.get('vehicle');
        const fuel = urlParams.get('fuel');
        const lang = urlParams.get('lang') || 'en';
        
        setVehicleType(vehicle);
        setFuelType(fuel);
        setCurrentLanguage(lang);
    }, [location]);

    const handleCompanySelect = (companyId) => {
        setSelectedCompany(companyId);
    };

    const handleContinue = () => {
        if (!selectedCompany) {
            const alertMessage = {
                'en': 'Please select a vehicle company',
                'hi': 'कृपया एक वाहन कंपनी चुनें',
                'bn': 'দয়া করে একটি গাড়ির কোম্পানি নির্বাচন করুন'
            };
            alert(alertMessage[currentLanguage] || alertMessage['en']);
            return;
        }

        setIsLoading(true);
        setTimeout(() => {
            const currentTranslations = languages[currentLanguage]?.translations || languages.en.translations;
            const successMessage = {
                'en': `Selected: ${currentTranslations.companies[selectedCompany].name}`,
                'hi': `चुना गया: ${currentTranslations.companies[selectedCompany].name}`,
                'bn': `নির্বাচিত: ${currentTranslations.companies[selectedCompany].name}`
            };
            alert(successMessage[currentLanguage] || successMessage['en']);
            setIsLoading(false);
        }, 1000);
    };

    const handleBack = () => {
        navigate(`/vehicle-type?lang=${currentLanguage}`);
    };

    const currentTranslations = languages[currentLanguage]?.translations || languages.en.translations;

    // Filter companies based on vehicle type
    const filteredCompanies = companies.filter(company => {
        if (vehicleType === '2-wheeler') {
            return company.category === '2wheeler' || company.category === 'all';
        } else if (vehicleType === '3-wheeler') {
            return company.category === '2wheeler' || company.category === 'all';
        } else if (vehicleType === '4-wheeler') {
            return company.category === 'cars' || company.category === 'all';
        } else if (['6-wheeler', '8-wheeler', '10-wheeler', '12-wheeler', '14-wheeler'].includes(vehicleType)) {
            return company.category === 'commercial' || company.category === 'all';
        }
        return true;
    });

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-black">
            <div className="max-w-6xl w-full space-y-6 p-8 bw-card">
                {/* Header Section */}
                <div className="text-center mb-8">
                    <button 
                        onClick={handleBack}
                        className="back-button mb-4"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        {currentTranslations.backBtn}
                    </button>
                    
                    <h1 className="logo">
                        Auto<span className="logo-accent">Hub</span>
                    </h1>
                    
                    <p className="subtitle">
                        {currentTranslations.title}
                    </p>
                    <p className="instruction-text">
                        {currentTranslations.subtitle}
                    </p>
                    
                    {/* Selected Vehicle and Fuel Info */}
                    <div className="selection-summary">
                        <div className="summary-item">
                            <span className="summary-label">
                                {currentLanguage === 'en' ? 'Vehicle:' :
                                 currentLanguage === 'hi' ? 'वाहन:' :
                                 currentLanguage === 'bn' ? 'গাড়ি:' :
                                 'Vehicle:'}
                            </span>
                            <span className="summary-value">{vehicleType}</span>
                        </div>
                        <div className="summary-item">
                            <span className="summary-label">
                                {currentLanguage === 'en' ? 'Fuel:' :
                                 currentLanguage === 'hi' ? 'ईंधन:' :
                                 currentLanguage === 'bn' ? 'জ্বালানী:' :
                                 'Fuel:'}
                            </span>
                            <span className="summary-value">{fuelType}</span>
                        </div>
                    </div>
                </div>
                
                {/* Company Selection Grid */}
                <div className="company-grid">
                    {filteredCompanies.map((company) => {
                        const companyInfo = currentTranslations.companies[company.id];
                        return (
                            <button
                                key={company.id}
                                onClick={() => handleCompanySelect(company.id)}
                                className={`company-option ${selectedCompany === company.id ? 'company-option-selected' : ''}`}
                            >
                                <div className="company-icon-container">
                                    <span className="company-icon">{company.icon}</span>
                                </div>
                                <div className="company-info">
                                    <div className="company-name">{companyInfo.name}</div>
                                    <div className="company-description">{companyInfo.description}</div>
                                </div>
                            </button>
                        );
                    })}
                </div>
                
                {/* Continue Button */}
                <div className="continue-section mt-8">
                    <button 
                        onClick={handleContinue}
                        disabled={isLoading || !selectedCompany}
                        className="bw-button w-full justify-center"
                    >
                        {isLoading ? (
                            <>
                                <span className="loading-spinner"></span>
                                {currentLanguage === 'en' ? 'Processing...' : 
                                 currentLanguage === 'hi' ? 'प्रोसेसिंग...' :
                                 currentLanguage === 'bn' ? 'প্রক্রিয়া করা হচ্ছে...' :
                                 'Processing...'}
                            </>
                        ) : (
                            currentTranslations.continueBtn
                        )}
                    </button>
                </div>
                
                {/* Help Text */}
                <div className="help-section text-center mt-6">
                    <p className="footer-text">
                        {currentTranslations.contactSupport} <span className="footer-link">{currentTranslations.contactLink}</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default VehicleCompanySelection;