import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AutoHubLogin.css';

const AutoHubLogin = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [currentLanguage, setCurrentLanguage] = useState('en');
    const navigate = useNavigate();

    // Complete Indian languages data
    const languages = {
        'en': { 
            name: 'English', 
            nativeName: 'English',
            translations: {
                subtitle: 'Select your role to get started',
                customerBtn: 'Login as Customer',
                mechanicBtn: 'Login as Mechanic',
                storeBtn: 'Login as Automobile Store',
                dividerOr: 'or',
                noAccount: "Don't have an account?",
                signupBtn: 'Sign up',
                forgotPassword: 'Forgot Password?',
                selectLanguage: 'Select Language'
            }
        },
        'hi': { 
            name: 'Hindi', 
            nativeName: 'हिन्दी',
            translations: {
                subtitle: 'आरंभ करने के लिए अपनी भूमिका चुनें',
                customerBtn: 'ग्राहक के रूप में लॉगिन करें',
                mechanicBtn: 'मैकेनिक के रूप में लॉगिन करें',
                storeBtn: 'ऑटोमोबाइल स्टोर के रूप में लॉगिन करें',
                dividerOr: 'या',
                noAccount: "खाता नहीं है?",
                signupBtn: 'साइन अप करें',
                forgotPassword: 'पासवर्ड भूल गए?',
                selectLanguage: 'भाषा चुनें'
            }
        },
        'bn': { 
            name: 'Bengali', 
            nativeName: 'বাংলা',
            translations: {
                subtitle: 'শুরু করতে আপনার ভূমিকা নির্বাচন করুন',
                customerBtn: 'গ্রাহক হিসাবে লগইন করুন',
                mechanicBtn: 'মেকানিক হিসাবে লগইন করুন',
                storeBtn: 'অটোমোবাইল স্টোর হিসাবে লগইন করুন',
                dividerOr: 'বা',
                noAccount: "অ্যাকাউন্ট নেই?",
                signupBtn: 'সাইন আপ করুন',
                forgotPassword: 'পাসওয়ার্ড ভুলে গেছেন?',
                selectLanguage: 'ভাষা নির্বাচন করুন'
            }
        },
        'te': { 
            name: 'Telugu', 
            nativeName: 'తెలుగు',
            translations: {
                subtitle: 'ప్రారంభించడానికి మీ పాత్రను ఎంచుకోండి',
                customerBtn: 'కస్టమర్‌గా లాగిన్ అవ్వండి',
                mechanicBtn: 'మెకానిక్‌గా లాగిన్ అవ్వండి',
                storeBtn: 'ఆటోమొబైల్ స్టోర్‌గా లాగిన్ అవ్వండి',
                dividerOr: 'లేదా',
                noAccount: "ఖాతా లేదు?",
                signupBtn: 'సైన్ అప్ చేయండి',
                forgotPassword: 'పాస్వర్డ్ మర్చిపోయారా?',
                selectLanguage: 'భాషను ఎంచుకోండి'
            }
        },
        'mr': { 
            name: 'Marathi', 
            nativeName: 'मराठी',
            translations: {
                subtitle: 'सुरू करण्यासाठी आपली भूमिका निवडा',
                customerBtn: 'ग्राहक म्हणून लॉगिन करा',
                mechanicBtn: 'मेकॅनिक म्हणून लॉगिन करा',
                storeBtn: 'ऑटोमोबाईल स्टोअर म्हणून लॉगिन करा',
                dividerOr: 'किंवा',
                noAccount: "खाते नाही?",
                signupBtn: 'साइन अप करा',
                forgotPassword: 'पासवर्ड विसरलात?',
                selectLanguage: 'भाषा निवडा'
            }
        },
        'ta': { 
            name: 'Tamil', 
            nativeName: 'தமிழ்',
            translations: {
                subtitle: 'தொடங்க உங்கள் பங்கைத் தேர்ந்தெடுக்கவும்',
                customerBtn: 'வாடிக்கையாளராக உள்நுழைக',
                mechanicBtn: 'மெக்கானிக்காக உள்நுழைக',
                storeBtn: 'ஆட்டோமொபைல் ஸ்டோராக உள்நுழைக',
                dividerOr: 'அல்லது',
                noAccount: "கணக்கு இல்லையா?",
                signupBtn: 'பதிவு செய்யவும்',
                forgotPassword: 'கடவுச்சொல் மறந்துவிட்டதா?',
                selectLanguage: 'மொழியைத் தேர்ந்தெடுக்கவும்'
            }
        },
        'ur': { 
            name: 'Urdu', 
            nativeName: 'اردو',
            translations: {
                subtitle: 'شروع کرنے کے لیے اپنا کردار منتخب کریں',
                customerBtn: 'کسٹمر کے طور پر لاگ ان کریں',
                mechanicBtn: 'میکینک کے طور پر لاگ ان کریں',
                storeBtn: 'آٹوموبائل اسٹور کے طور پر لاگ ان کریں',
                dividerOr: 'یا',
                noAccount: "اکاؤنٹ نہیں ہے؟",
                signupBtn: 'سائن اپ کریں',
                forgotPassword: 'پاس ورڈ بھول گئے؟',
                selectLanguage: 'زبان منتخب کریں'
            }
        },
        'gu': { 
            name: 'Gujarati', 
            nativeName: 'ગુજરાતી',
            translations: {
                subtitle: 'શરૂ કરવા માટે તમારી ભૂમિકા પસંદ કરો',
                customerBtn: 'ગ્રાહક તરીકે લૉગિન કરો',
                mechanicBtn: 'મેકેનિક તરીકે લૉગિન કરો',
                storeBtn: 'ઓટોમોબાઇલ સ્ટોર તરીકે લૉગિન કરો',
                dividerOr: 'અથવા',
                noAccount: "એકાઉન્ટ નથી?",
                signupBtn: 'સાઇન અપ કરો',
                forgotPassword: 'પાસવર્ડ ભૂલી ગયા છો?',
                selectLanguage: 'ભાષા પસંદ કરો'
            }
        },
        'kn': { 
            name: 'Kannada', 
            nativeName: 'ಕನ್ನಡ',
            translations: {
                subtitle: 'ಪ್ರಾರಂಭಿಸಲು ನಿಮ್ಮ ಪಾತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
                customerBtn: 'ಗ್ರಾಹಕರಾಗಿ ಲಾಗಿನ್ ಆಗಿ',
                mechanicBtn: 'ಮೆಕ್ಯಾನಿಕ್ ಆಗಿ ಲಾಗಿನ್ ಆಗಿ',
                storeBtn: 'ಆಟೋಮೊಬೈಲ್ ಸ್ಟೋರ್ ಆಗಿ ಲಾಗಿನ್ ಆಗಿ',
                dividerOr: 'ಅಥವಾ',
                noAccount: "ಖಾತೆ ಇಲ್ಲವೇ?",
                signupBtn: 'ಸೈನ್ ಅಪ್ ಮಾಡಿ',
                forgotPassword: 'ಪಾಸ್ವರ್ಡ್ ಮರೆತಿರಾ?',
                selectLanguage: 'ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ'
            }
        },
        'ml': { 
            name: 'Malayalam', 
            nativeName: 'മലയാളം',
            translations: {
                subtitle: 'ആരംഭിക്കുന്നതിന് നിങ്ങളുടെ റോൾ തിരഞ്ഞെടുക്കുക',
                customerBtn: 'കസ്റ്റമർ ആയി ലോഗിൻ ചെയ്യുക',
                mechanicBtn: 'മെക്കാനിക്ക് ആയി ലോഗിൻ ചെയ്യുക',
                storeBtn: 'ഓട്ടോമോബൈൽ സ്റ്റോർ ആയി ലോഗിൻ ചെയ്യുക',
                dividerOr: 'അല്ലെങ്കിൽ',
                noAccount: "അക്കൗണ്ട് ഇല്ലേ?",
                signupBtn: 'സൈൻ അപ്പ് ചെയ്യുക',
                forgotPassword: 'പാസ്‌വേഡ് മറന്നോ?',
                selectLanguage: 'ഭാഷ തിരഞ്ഞെടുക്കുക'
            }
        },
        'or': { 
            name: 'Odia', 
            nativeName: 'ଓଡ଼ିଆ',
            translations: {
                subtitle: 'ଆରମ୍ଭ କରିବାକୁ ଆପଣଙ୍କର ଭୂମିକା ଚୟନ କରନ୍ତୁ',
                customerBtn: 'ଗ୍ରାହକ ଭାବରେ ଲଗଇନ୍ କରନ୍ତୁ',
                mechanicBtn: 'ମେକାନିକ୍ ଭାବରେ ଲଗଇନ୍ କରନ୍ତୁ',
                storeBtn: 'ଅଟୋମୋବାଇଲ୍ ଷ୍ଟୋର୍ ଭାବରେ ଲଗଇନ୍ କରନ୍ତୁ',
                dividerOr: 'କିମ୍ବା',
                noAccount: "ଆକାଉଣ୍ଟ୍ ନାହିଁ?",
                signupBtn: 'ସାଇନ୍ ଅପ୍ କରନ୍ତୁ',
                forgotPassword: 'ପାସୱାର୍ଡ ଭୁଲିଗଲେ କି?',
                selectLanguage: 'ଭାଷା ଚୟନ କରନ୍ତୁ'
            }
        },
        'pa': { 
            name: 'Punjabi', 
            nativeName: 'ਪੰਜਾਬੀ',
            translations: {
                subtitle: 'ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਆਪਣੀ ਭੂਮਿਕਾ ਚੁਣੋ',
                customerBtn: 'ਗਾਹਕ ਵਜੋਂ ਲੌਗਇਨ ਕਰੋ',
                mechanicBtn: 'ਮਕੈਨਿਕ ਵਜੋਂ ਲੌਗਇਨ ਕਰੋ',
                storeBtn: 'ਆਟੋਮੋਬਾਈਲ ਸਟੋਰ ਵਜੋਂ ਲੌਗਇਨ ਕਰੋ',
                dividerOr: 'ਜਾਂ',
                noAccount: "ਖਾਤਾ ਨਹੀਂ ਹੈ?",
                signupBtn: 'ਸਾਈਨ ਅੱਪ ਕਰੋ',
                forgotPassword: 'ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ?',
                selectLanguage: 'ਭਾਸ਼ਾ ਚੁਣੋ'
            }
        },
        'as': { 
            name: 'Assamese', 
            nativeName: 'অসমীয়া',
            translations: {
                subtitle: 'আৰম্ভ কৰিবলৈ আপোনাৰ ভূমিকা বাছনি কৰক',
                customerBtn: 'গ্ৰাহক হিচাপে লগিন কৰক',
                mechanicBtn: 'মেকানিক হিচাপে লগিন কৰক',
                storeBtn: 'অটোমোবাইল ষ্ট' + 'ৰ হিচাপে লগিন কৰক',
                dividerOr: 'বা',
                noAccount: "একাউণ্ট নাই?",
                signupBtn: 'ছাইন আপ কৰক',
                forgotPassword: 'পাছৱৰ্ড পাহৰিলে?',
                selectLanguage: 'ভাষা বাছনি কৰক'
            }
        },
        'mai': { 
            name: 'Maithili', 
            nativeName: 'मैथिली',
            translations: {
                subtitle: 'शुरू करबाक लेल अपन भूमिका चुनू',
                customerBtn: 'ग्राहक के रूप मे लॉगिन करू',
                mechanicBtn: 'मैकेनिक के रूप मे लॉगिन करू',
                storeBtn: 'ऑटोमोबाइल स्टोर के रूप मे लॉगिन करू',
                dividerOr: 'या',
                noAccount: "खाता नहि अछि?",
                signupBtn: 'साइन अप करू',
                forgotPassword: 'पासवर्ड भूल गेल?',
                selectLanguage: 'भाषा चुनू'
            }
        },
        'sa': { 
            name: 'Sanskrit', 
            nativeName: 'संस्कृतम्',
            translations: {
                subtitle: 'आरभ्यताम् इति स्वव्यापारं चिनुत',
                customerBtn: 'ग्राहकरूपेण प्रविशत',
                mechanicBtn: 'यन्त्रज्ञरूपेण प्रविशत',
                storeBtn: 'स्वचालितयानभाण्डाररूपेण प्रविशत',
                dividerOr: 'वा',
                noAccount: "लेखः नास्ति?",
                signupBtn: 'साइन् अप् कुर्वन्तु',
                forgotPassword: 'गुप्तशब्दः विस्मृतः?',
                selectLanguage: 'भाषां चिनुत'
            }
        },
        'ks': { 
            name: 'Kashmiri', 
            nativeName: 'कॉशुर',
            translations: {
                subtitle: 'शुरू करन बर अपन रोल चुनव',
                customerBtn: 'ग्राहक बनाव लॉगिन',
                mechanicBtn: 'मैकेनिक बनाव लॉगिन',
                storeBtn: 'ऑटोमोबाइल स्टोर बनाव लॉगिन',
                dividerOr: 'या',
                noAccount: "खाता नहि?",
                signupBtn: 'साइन अप',
                forgotPassword: 'पासवर्ड भूल?',
                selectLanguage: 'भाषा चुनव'
            }
        },
        'ne': { 
            name: 'Nepali', 
            nativeName: 'नेपाली',
            translations: {
                subtitle: 'सुरु गर्न तपाईंको भूमिका चयन गर्नुहोस्',
                customerBtn: 'ग्राहकको रूपमा लगइन गर्नुहोस्',
                mechanicBtn: 'मेकानिकको रूपमा लगइन गर्नुहोस्',
                storeBtn: 'अटोमोबाइल स्टोरको रूपमा लगइन गर्नुहोस्',
                dividerOr: 'वा',
                noAccount: "खाता छैन?",
                signupBtn: 'साइन अप गर्नुहोस्',
                forgotPassword: 'पासवर्ड बिर्सनुभयो?',
                selectLanguage: 'भाषा चयन गर्नुहोस्'
            }
        },
        'si': { 
            name: 'Sinhala', 
            nativeName: 'සිංහල',
            translations: {
                subtitle: 'ආරම්භ කිරීමට ඔබගේ භූමිකාව තෝරන්න',
                customerBtn: 'පාරිභෝගිකයෙකු ලෙස පුරන්න',
                mechanicBtn: 'මෙකානික්වරයෙකු ලෙස පුරන්න',
                storeBtn: 'මෝටර් රථ ගබඩාවක් ලෙස පුරන්න',
                dividerOr: 'හෝ',
                noAccount: "ගිණුමක් නැද්ද?",
                signupBtn: 'ලියාපදිංචි වන්න',
                forgotPassword: 'මුරපදය අමතක වුණාද?',
                selectLanguage: 'භාෂාව තෝරන්න'
            }
        },
        'doi': { 
            name: 'Dogri', 
            nativeName: 'डोगरी',
            translations: {
                subtitle: 'शुरू करने ले अपने भूमिका चुनो',
                customerBtn: 'ग्राहक बनावे लॉगिन',
                mechanicBtn: 'मैकेनिक बनावे लॉगिन',
                storeBtn: 'ऑटोमोबाइल स्टोर बनावे लॉगिन',
                dividerOr: 'या',
                noAccount: "खाता नेई है?",
                signupBtn: 'साइन अप',
                forgotPassword: 'पासवर्ड भूल गए?',
                selectLanguage: 'भाषा चुनो'
            }
        },
        'kok': { 
            name: 'Konkani', 
            nativeName: 'कोंकणी',
            translations: {
                subtitle: 'सुरवात करचे आपली भूमिका निवडात',
                customerBtn: 'गिरायक म्हणून लॉगिन करात',
                mechanicBtn: 'मेकॅनिक म्हणून लॉगिन करात',
                storeBtn: 'ऑटोमोबाईल स्टोर म्हणून लॉगिन करात',
                dividerOr: 'किंवा',
                noAccount: "खाते ना?",
                signupBtn: 'साइन अप करात',
                forgotPassword: 'पासवर्ड विसरलात?',
                selectLanguage: 'भास निवडात'
            }
        },
        'mni': { 
            name: 'Manipuri', 
            nativeName: 'মৈতৈলোন্',
            translations: {
                subtitle: 'ꯍꯧꯖꯤꯛ ꯍꯧꯖꯤꯛ ꯑꯣꯏꯔꯕ ꯑꯗꯣꯝꯒꯤ ꯔꯣꯜ ꯈꯟ꯫',
                customerBtn: 'ꯀꯁ꯭ꯇꯃꯔ ꯑꯣꯏꯅꯥ ꯂꯣꯒꯤꯟ ꯇꯧ꯫',
                mechanicBtn: 'ꯃꯦꯀꯥꯅꯤꯛ ꯑꯣꯏꯅꯥ ꯂꯣꯒꯤꯟ ꯇꯧ꯫',
                storeBtn: 'ꯑꯣꯇꯣꯃꯣꯕꯥꯏꯜ ꯁ꯭ꯇꯣꯔ ꯑꯣꯏꯅꯥ ꯂꯣꯒꯤꯟ ꯇꯧ꯫',
                dividerOr: 'ꯅꯠꯇꯦ',
                noAccount: "ꯑꯦꯀꯥꯎꯟꯠ ꯂꯩꯇꯦ?",
                signupBtn: 'ꯁꯥꯏꯟ ꯑꯦꯞ',
                forgotPassword: 'ꯄꯥꯁꯋꯔꯗ ꯍꯤꯗꯥꯡꯕꯔꯦ?',
                selectLanguage: 'ꯂꯣꯜ ꯈꯟ꯫'
            }
        },
        'sat': { 
            name: 'Santali', 
            nativeName: 'ᱥᱟᱱᱛᱟᱲᱤ',
            translations: {
                subtitle: 'ᱮᱦᱚᱵ ᱞᱟᱹᱜᱤᱫ ᱟᱢᱟᱜ ᱮᱱᱮᱢ ᱵᱟᱪᱷᱟᱣ ᱢᱮ',
                customerBtn: 'ᱜᱽᱨᱟᱦᱚᱠ ᱞᱮᱠᱟᱛᱮ ᱵᱷᱤᱛ ᱵᱚᱞᱚ ᱢᱮ',
                mechanicBtn: 'ᱢᱮᱠᱟᱱᱤᱠ ᱞᱮᱠᱟᱛᱮ ᱵᱷᱤᱛ ᱵᱚᱞᱚ ᱢᱮ',
                storeBtn: 'ᱚᱴᱚᱢᱚᱵᱟᱭᱤᱞ ᱥᱴᱚᱨ ᱞᱮᱠᱟᱛᱮ ᱵᱷᱤᱛ ᱵᱚᱞᱚ ᱢᱮ',
                dividerOr: '或',
                noAccount: "ᱟᱠᱟᱭᱩᱱᱴ ᱵᱟᱹᱱᱩᱜᱼᱟ?",
                signupBtn: 'ᱥᱟᱭᱤᱱ ᱚᱯ',
                forgotPassword: 'ᱫᱟᱱᱟᱝ ᱥᱟᱵᱟᱫ ᱧᱮᱸᱜ ᱟ?',
                selectLanguage: 'ᱯᱟᱹᱨᱥᱤ ᱵᱟᱪᱷᱟᱣ ᱢᱮ'
            }
        },
        'bho': { 
            name: 'Bhojpuri', 
            nativeName: 'भोजपुरी',
            translations: {
                subtitle: 'शुरू करे खातिर अपना भूमिका चुनीं',
                customerBtn: 'ग्राहक के रूप में लॉगिन करीं',
                mechanicBtn: 'मैकेनिक के रूप में लॉगिन करीं',
                storeBtn: 'ऑटोमोबाइल स्टोर के रूप में लॉगिन करीं',
                dividerOr: 'या',
                noAccount: "खाता ना बा?",
                signupBtn: 'साइन अप करीं',
                forgotPassword: 'पासवर्ड भूल गइल बानी?',
                selectLanguage: 'भाषा चुनीं'
            }
        }
    };

    // Consolidated login handler
    const handleLogin = async (role) => {
        if (isLoading) return;
        
        setIsLoading(true);
        
        setTimeout(() => {
            if (role === 'customer') {
                navigate('/vehicle-type');
            } else {
                console.log(`Redirecting to ${role} Login`);
                alert(`${role} Login Selected!`);
            }
            setIsLoading(false);
        }, 500);
    };

    // Sign up handler
    const handleSignUp = () => {
        console.log('Redirecting to Sign Up');
        alert('Sign Up Selected!');
    };

    // Language change handler
    const handleLanguageChange = (language) => {
        console.log(`Language changed to: ${language}`);
        setCurrentLanguage(language);
    };

    // Add keyboard navigation support
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key >= '1' && event.key <= '3') {
                const roles = ['customer', 'mechanic', 'store'];
                const index = parseInt(event.key) - 1;
                if (index < roles.length) {
                    handleLogin(roles[index]);
                }
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isLoading]);

    const currentTranslations = languages[currentLanguage]?.translations || languages.en.translations;

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-black">
            <div className="max-w-md w-full space-y-6 p-8 bw-card">
                {/* Header Section */}
                <div className="text-center mb-8">
                    <h1 className="logo">
                        Auto<span className="logo-accent">Nexa</span>
                    </h1>
                    <p className="subtitle">
                        {currentTranslations.subtitle}
                    </p>
                </div>
                
                {/* Buttons Section */}
                <div className="space-y-4 mb-8">
                    <button 
                        onClick={() => handleLogin('customer')}
                        disabled={isLoading}
                        className="bw-button"
                    >
                        <svg className="role-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                        </svg>
                        {isLoading ? (
                            <>
                                <span className="loading-spinner"></span>
                                Redirecting...
                            </>
                        ) : (
                            currentTranslations.customerBtn
                        )}
                    </button>

                    <button 
                        onClick={() => handleLogin('mechanic')}
                        disabled={isLoading}
                        className="bw-button"
                    >
                        <svg className="role-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                        </svg>
                        {isLoading ? (
                            <>
                                <span className="loading-spinner"></span>
                                Redirecting...
                            </>
                        ) : (
                            currentTranslations.mechanicBtn
                        )}
                    </button>

                    <button 
                        onClick={() => handleLogin('store')}
                        disabled={isLoading}
                        className="bw-button"
                    >
                        <svg className="role-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                        </svg>
                        {isLoading ? (
                            <>
                                <span className="loading-spinner"></span>
                                Redirecting...
                            </>
                        ) : (
                            currentTranslations.storeBtn
                        )}
                    </button>
                </div>
                
                {/* Divider */}
                <div className="divider">
                    <span className="divider-text">{currentTranslations.dividerOr}</span>
                </div>
                
                {/* Footer Links */}
                <div className="text-center mb-6">
                    <p className="footer-text">
                        {currentTranslations.noAccount}
                        <button 
                            className="footer-link ml-2" 
                            onClick={handleSignUp}
                            disabled={isLoading}
                        >
                            {currentTranslations.signupBtn}
                        </button>
                    </p>
                    
                </div>
                
                {/* Language Selector */}
                <div className="language-section">
                    <div className="text-center">
                        <p className="footer-text mb-4">
                            {currentTranslations.selectLanguage}
                        </p>
                        <select 
                            className="language-selector" 
                            value={currentLanguage}
                            onChange={(e) => handleLanguageChange(e.target.value)}
                            disabled={isLoading}
                        >
                            {Object.keys(languages).map((code) => (
                                <option key={code} value={code}>
                                    {languages[code].name} - {languages[code].nativeName}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AutoHubLogin;