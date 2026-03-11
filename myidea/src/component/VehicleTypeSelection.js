import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './AutoHubLogin.css';

const VehicleTypeSelection = () => {
    const [selectedVehicle, setSelectedVehicle] = useState('');
    const [selectedFuel, setSelectedFuel] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [currentLanguage, setCurrentLanguage] = useState('en');
    const [showFuelSelection, setShowFuelSelection] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    // Complete Indian languages data with fuel type translations
    const languages = {
        'en': { 
            name: 'English', 
            nativeName: 'English',
            translations: {
                title: 'What type of vehicle do you have?',
                subtitle: 'How many wheels does your vehicle have?',
                fuelTitle: 'What fuel does your vehicle use?',
                fuelSubtitle: 'Select your fuel type',
                continueBtn: 'Next',
                contactSupport: "Don't see your vehicle?",
                contactLink: 'Get help',
                backBtn: 'Go Back',
                selectFuel: 'Select Fuel Type',
                // Vehicle descriptions in simple language
                vehicles: {
                    '2-wheeler': { name: '2 Wheels', description: 'Bike, Scooter' },
                    '3-wheeler': { name: '3 Wheels', description: 'Auto, Three-wheeler' },
                    '4-wheeler': { name: '4 Wheels', description: 'Car, Jeep' },
                    '6-wheeler': { name: '6 Wheels', description: 'Small Truck' },
                    '8-wheeler': { name: '8 Wheels', description: 'Big Truck' },
                    '10-wheeler': { name: '10 Wheels', description: 'Very Big Truck' },
                    '12-wheeler': { name: '12 Wheels', description: 'Long Truck' },
                    '14-wheeler': { name: '14 Wheels', description: 'Extra Long Truck' }
                },
                // Fuel types
                fuelTypes: {
                    'petrol': { name: 'Petrol', description: 'Gasoline' },
                    'diesel': { name: 'Diesel', description: 'Diesel Fuel' },
                    'cng': { name: 'CNG', description: 'Compressed Natural Gas' },
                    'electric': { name: 'Electric', description: 'Battery Electric' },
                    'lpg': { name: 'LPG', description: 'Liquefied Petroleum Gas' }
                }
            }
        },
        'hi': { 
            name: 'Hindi', 
            nativeName: 'हिन्दी',
            translations: {
                title: 'आपके पास किस तरह की गाड़ी है?',
                subtitle: 'आपकी गाड़ी में कितने पहिए हैं?',
                fuelTitle: 'आपकी गाड़ी कौन सा ईंधन इस्तेमाल करती है?',
                fuelSubtitle: 'अपना ईंधन प्रकार चुनें',
                continueBtn: 'आगे बढ़ें',
                contactSupport: "आपकी गाड़ी नहीं दिख रही?",
                contactLink: 'मदद लें',
                backBtn: 'वापस जाएं',
                selectFuel: 'ईंधन प्रकार चुनें',
                vehicles: {
                    '2-wheeler': { name: '2 पहिए', description: 'बाइक, स्कूटर' },
                    '3-wheeler': { name: '3 पहिए', description: 'ऑटो, तिपहिया' },
                    '4-wheeler': { name: '4 पहिए', description: 'कार, जीप' },
                    '6-wheeler': { name: '6 पहिए', description: 'छोटा ट्रक' },
                    '8-wheeler': { name: '8 पहिए', description: 'बड़ा ट्रक' },
                    '10-wheeler': { name: '10 पहिए', description: 'बहुत बड़ा ट्रक' },
                    '12-wheeler': { name: '12 पहिए', description: 'लंबा ट्रक' },
                    '14-wheeler': { name: '14 पहिए', description: 'बहुत लंबा ट्रक' }
                },
                fuelTypes: {
                    'petrol': { name: 'पेट्रोल', description: 'पेट्रोल' },
                    'diesel': { name: 'डीजल', description: 'डीजल' },
                    'cng': { name: 'सीएनजी', description: 'कंप्रेस्ड नेचुरल गैस' },
                    'electric': { name: 'इलेक्ट्रिक', description: 'बैटरी इलेक्ट्रिक' },
                    'lpg': { name: 'एलपीजी', description: 'लिक्विफाइड पेट्रोलियम गैस' }
                }
            }
        },
        'bn': { 
            name: 'Bengali', 
            nativeName: 'বাংলা',
            translations: {
                title: 'আপনার কী ধরনের গাড়ি আছে?',
                subtitle: 'আপনার গাড়িতে কয়টি চাকা আছে?',
                fuelTitle: 'আপনার গাড়ি কোন জ্বালানী ব্যবহার করে?',
                fuelSubtitle: 'আপনার জ্বালানীর ধরন নির্বাচন করুন',
                continueBtn: 'পরবর্তী',
                contactSupport: "আপনার গাড়ি দেখা যাচ্ছে না?",
                contactLink: 'সাহায্য নিন',
                backBtn: 'পিছনে যান',
                selectFuel: 'জ্বালানী প্রকার নির্বাচন করুন',
                vehicles: {
                    '2-wheeler': { name: '২ চাকা', description: 'বাইক, স্কুটার' },
                    '3-wheeler': { name: '৩ চাকা', description: 'অটো, তিন চাকা' },
                    '4-wheeler': { name: '৪ চাকা', description: 'গাড়ি, জিপ' },
                    '6-wheeler': { name: '৬ চাকা', description: 'ছোট ট্রাক' },
                    '8-wheeler': { name: '৮ চাকা', description: 'বড় ট্রাক' },
                    '10-wheeler': { name: '১০ চাকা', description: 'খুব বড় ট্রাক' },
                    '12-wheeler': { name: '১২ চাকা', description: 'লম্বা ট্রাক' },
                    '14-wheeler': { name: '১৪ চাকা', description: 'অতিরিক্ত লম্বা ট্রাক' }
                },
                fuelTypes: {
                    'petrol': { name: 'পেট্রোল', description: 'পেট্রোল' },
                    'diesel': { name: 'ডিজেল', description: 'ডিজেল' },
                    'cng': { name: 'সিএনজি', description: 'কম্প্রেসড ন্যাচারাল গ্যাস' },
                    'electric': { name: 'ইলেকট্রিক', description: 'ব্যাটারি ইলেকট্রিক' },
                    'lpg': { name: 'এলপিজি', description: 'লিকুইফাইড পেট্রোলিয়াম গ্যাস' }
                }
            }
        },
        // Add other languages with the same structure...
    };

    const vehicleTypes = [
        {
            id: '2-wheeler',
            icon: (
                <svg className="vehicle-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            )
        },
        {
            id: '3-wheeler',
            icon: (
                <svg className="vehicle-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
            )
        },
        {
            id: '4-wheeler',
            icon: (
                <svg className="vehicle-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
            )
        },
        {
            id: '6-wheeler',
            icon: (
                <svg className="vehicle-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            )
        },
        {
            id: '8-wheeler',
            icon: (
                <svg className="vehicle-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
            )
        },
        {
            id: '10-wheeler',
            icon: (
                <svg className="vehicle-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                </svg>
            )
        },
        {
            id: '12-wheeler',
            icon: (
                <svg className="vehicle-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
            )
        },
        {
            id: '14-wheeler',
            icon: (
                <svg className="vehicle-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
                </svg>
            )
        }
    ];

    const fuelTypes = [
        {
            id: 'petrol',
            icon: (
                <svg className="fuel-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
            )
        },
        {
            id: 'diesel',
            icon: (
                <svg className="fuel-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
            )
        },
        {
            id: 'cng',
            icon: (
                <svg className="fuel-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            )
        },
        {
            id: 'electric',
            icon: (
                <svg className="fuel-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            )
        },
        {
            id: 'lpg',
            icon: (
                <svg className="fuel-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                </svg>
            )
        }
    ];

    // Get language from URL params or use default
    useEffect(() => {
        const urlParams = new URLSearchParams(location.search);
        const lang = urlParams.get('lang') || 'en';
        setCurrentLanguage(lang);
    }, [location]);

    const handleVehicleSelect = (vehicleId) => {
        setSelectedVehicle(vehicleId);
        setShowFuelSelection(true);
    };

    const handleFuelSelect = (fuelId) => {
        setSelectedFuel(fuelId);
    };

    const handleBackToVehicle = () => {
        setShowFuelSelection(false);
        setSelectedFuel('');
    };

    // ADDED MISSING handleBack FUNCTION
    const handleBack = () => {
        if (showFuelSelection) {
            handleBackToVehicle();
        } else {
            navigate(`/?lang=${currentLanguage}`);
        }
    };

    const handleContinue = () => {
        if (!selectedVehicle || !selectedFuel) {
            const alertMessage = {
                'en': 'Please select both vehicle type and fuel type',
                'hi': 'कृपया वाहन प्रकार और ईंधन प्रकार दोनों चुनें',
                'bn': 'দয়া করে গাড়ির ধরন এবং জ্বালানীর ধরন উভয় নির্বাচন করুন'
            };
            alert(alertMessage[currentLanguage] || alertMessage['en']);
            return;
        }

        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            // Navigate to company selection with both vehicle and fuel type
            navigate(`/vehicle-company?vehicle=${selectedVehicle}&fuel=${selectedFuel}&lang=${currentLanguage}`);
        }, 1000);
    };

    const currentTranslations = languages[currentLanguage]?.translations || languages.en.translations;

    return (
        <div className="vehicle-selection-screen">
            <div className="vehicle-selection-container">
                {/* Header Section */}
                <div className="text-center mb-6">
                    <button 
                        onClick={handleBack}
                        className="back-button"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        {currentTranslations.backBtn}
                    </button>
                    
                    <h1 className="logo">
                        Auto<span className="logo-accent">Hub</span>
                    </h1>
                    
                    {!showFuelSelection ? (
                        <>
                            <p className="subtitle">
                                {currentTranslations.title}
                            </p>
                            <p className="instruction-text">
                                {currentTranslations.subtitle}
                            </p>
                        </>
                    ) : (
                        <>
                            <p className="subtitle">
                                {currentTranslations.fuelTitle}
                            </p>
                            <p className="instruction-text">
                                {currentTranslations.fuelSubtitle}
                            </p>
                            <div className="selected-vehicle-info">
                                <span className="selected-label">
                                    {currentLanguage === 'en' ? 'Selected Vehicle:' :
                                     currentLanguage === 'hi' ? 'चुना गया वाहन:' :
                                     currentLanguage === 'bn' ? 'নির্বাচিত গাড়ি:' :
                                     currentLanguage === 'te' ? 'ఎంచుకున్న వాహనం:' :
                                     currentLanguage === 'mr' ? 'निवडलेले वाहन:' :
                                     currentLanguage === 'ta' ? 'தேர்ந்தெடுக்கப்பட்ட வாகனம்:' :
                                     currentLanguage === 'gu' ? 'પસંદ કરેલ વાહન:' :
                                     currentLanguage === 'kn' ? 'ಆಯ್ಕೆ ಮಾಡಲಾದ ವಾಹನ:' :
                                     currentLanguage === 'ml' ? 'തിരഞ്ഞെടുത്ത വാഹനം:' :
                                     currentLanguage === 'pa' ? 'ਚੁਣੀ ਗਈ ਗੱਡੀ:' : 'Selected Vehicle:'}
                                </span>
                                <span className="selected-value">
                                    {currentTranslations.vehicles[selectedVehicle]?.name}
                                </span>
                            </div>
                        </>
                    )}
                </div>
                
                {/* Vehicle Selection Grid */}
                {!showFuelSelection ? (
                    <div className="vehicle-grid-container">
                        <div className="vehicle-grid">
                            {vehicleTypes.map((vehicle) => {
                                const vehicleInfo = currentTranslations.vehicles[vehicle.id];
                                return (
                                    <button
                                        key={vehicle.id}
                                        onClick={() => handleVehicleSelect(vehicle.id)}
                                        className={`vehicle-option ${selectedVehicle === vehicle.id ? 'vehicle-option-selected' : ''}`}
                                    >
                                        <div className="vehicle-icon-container">
                                            {vehicle.icon}
                                        </div>
                                        <div className="vehicle-info">
                                            <div className="vehicle-name">{vehicleInfo.name}</div>
                                            <div className="vehicle-description">{vehicleInfo.description}</div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ) : (
                    /* Fuel Selection Grid */
                    <div className="fuel-grid-container">
                        <div className="fuel-grid">
                            {fuelTypes.map((fuel) => {
                                const fuelInfo = currentTranslations.fuelTypes[fuel.id];
                                return (
                                    <button
                                        key={fuel.id}
                                        onClick={() => handleFuelSelect(fuel.id)}
                                        className={`fuel-option ${selectedFuel === fuel.id ? 'fuel-option-selected' : ''}`}
                                    >
                                        <div className="fuel-icon-container">
                                            {fuel.icon}
                                        </div>
                                        <div className="fuel-info">
                                            <div className="fuel-name">{fuelInfo.name}</div>
                                            <div className="fuel-description">{fuelInfo.description}</div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}
                
                {/* Continue Button */}
                <div className="continue-section">
                    <button 
                        onClick={showFuelSelection ? handleContinue : () => {}}
                        disabled={isLoading || (showFuelSelection ? !selectedFuel : !selectedVehicle)}
                        className="bw-button w-full justify-center"
                    >
                        {isLoading ? (
                            <>
                                <span className="loading-spinner"></span>
                                {currentLanguage === 'en' ? 'Processing...' : 
                                 currentLanguage === 'hi' ? 'प्रोसेसिंग...' :
                                 currentLanguage === 'bn' ? 'প্রক্রিয়া করা হচ্ছে...' :
                                 currentLanguage === 'te' ? 'ప్రాసెసింగ్...' :
                                 currentLanguage === 'mr' ? 'प्रोसेसिंग...' :
                                 currentLanguage === 'ta' ? 'செயல்படுத்துகிறது...' :
                                 currentLanguage === 'gu' ? 'પ્રોસેસિંગ...' :
                                 currentLanguage === 'kn' ? 'ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲಾಗುತ್ತಿದೆ...' :
                                 currentLanguage === 'ml' ? 'പ്രോസസ്സിംഗ്...' :
                                 currentLanguage === 'pa' ? 'ਪ੍ਰੋਸੈਸਿੰਗ...' : 'Processing...'}
                            </>
                        ) : (
                            showFuelSelection ? currentTranslations.continueBtn : currentTranslations.selectFuel
                        )}
                    </button>
                </div>
                
                {/* Help Text */}
                <div className="help-section">
                    <p className="footer-text">
                        {currentTranslations.contactSupport} <span className="footer-link">{currentTranslations.contactLink}</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default VehicleTypeSelection;