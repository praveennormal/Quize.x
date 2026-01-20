
import { Question } from '../types';

export const OFFLINE_QUIZZES: Record<string, Record<string, Question[]>> = {
  'en': {
    'Tamil': [
      { id: 'en-ta-1', text: 'Who wrote the "Thirukkural"?', options: ['Kambar', 'Thiruvalluvar', 'Avvaiyar', 'Bharathiyar'], correctAnswer: 'Thiruvalluvar', explanation: 'Thiruvalluvar is the celebrated author of the Thirukkural, a classic Tamil text.' },
      { id: 'en-ta-2', text: 'Which ancient Tamil dynasty was known for their naval power?', options: ['Cheras', 'Pandayas', 'Cholas', 'Pallavas'], correctAnswer: 'Cholas', explanation: 'The Cholas were famous for their massive navy and influence across Southeast Asia.' },
      { id: 'en-ta-3', text: 'Which city is known as the "Athens of the East" due to its rich Tamil heritage?', options: ['Chennai', 'Madurai', 'Coimbatore', 'Thanjavur'], correctAnswer: 'Madurai', explanation: 'Madurai is one of the oldest continuously inhabited cities in the world and a hub for Tamil Sangams.' },
      { id: 'en-ta-4', text: 'Who is known as the "Mahakavi" of Tamil poetry?', options: ['Kambar', 'Bharathidasan', 'Subramania Bharati', 'Kannadasan'], correctAnswer: 'Subramania Bharati', explanation: 'Subramania Bharati was a pioneer of modern Tamil poetry and a freedom fighter.' },
      { id: 'en-ta-5', text: 'What is the oldest known Sangam literature work?', options: ['Tolkappiyam', 'Silappatikaram', 'Manimekalai', 'Purananuru'], correctAnswer: 'Tolkappiyam', explanation: 'Tolkappiyam is the oldest extant work of Tamil literature and grammar.' }
    ],
    'English': [
      { id: 'en-en-1', text: 'Which part of speech describes a verb, adjective, or another adverb?', options: ['Noun', 'Pronoun', 'Adverb', 'Preposition'], correctAnswer: 'Adverb', explanation: 'Adverbs typically end in -ly and provide context about how, when, or where an action happens.' },
      { id: 'en-en-2', text: 'Who wrote "Romeo and Juliet"?', options: ['Charles Dickens', 'William Shakespeare', 'Mark Twain', 'Jane Austen'], correctAnswer: 'William Shakespeare', explanation: 'Shakespeare is widely regarded as the greatest writer in the English language.' },
      { id: 'en-en-3', text: 'What is a word that has the same meaning as another word?', options: ['Antonym', 'Homonym', 'Synonym', 'Acronym'], correctAnswer: 'Synonym', explanation: 'Synonyms like "happy" and "joyful" share similar meanings.' },
      { id: 'en-en-4', text: 'Which of these is a collective noun?', options: ['Water', 'Swarm', 'Running', 'Quickly'], correctAnswer: 'Swarm', explanation: 'Collective nouns refer to groups, like a "swarm" of bees.' },
      { id: 'en-en-5', text: 'Identify the conjunction in: "I wanted to go, but I was tired."', options: ['Wanted', 'But', 'Tired', 'Was'], correctAnswer: 'But', explanation: 'Conjunctions like "but" connect words, phrases, or clauses.' }
    ],
    'Maths': [
      { id: 'en-ma-1', text: 'What is the square root of 144?', options: ['10', '12', '14', '16'], correctAnswer: '12', explanation: '12 x 12 = 144.' },
      { id: 'en-ma-2', text: 'What is the value of Pi (π) to two decimal places?', options: ['3.12', '3.14', '3.16', '3.18'], correctAnswer: '3.14', explanation: 'Pi is a mathematical constant approximately equal to 3.14159.' },
      { id: 'en-ma-3', text: 'How many degrees are in a right angle?', options: ['45°', '90°', '180°', '360°'], correctAnswer: '90°', explanation: 'A right angle is exactly 90 degrees.' },
      { id: 'en-ma-4', text: 'What is 7 multiplied by 8?', options: ['54', '56', '58', '62'], correctAnswer: '56', explanation: '7 x 8 = 56.' },
      { id: 'en-ma-5', text: 'Which shape has five sides?', options: ['Hexagon', 'Pentagon', 'Octagon', 'Heptagon'], correctAnswer: 'Pentagon', explanation: 'A pentagon is a polygon with five edges and five vertices.' }
    ],
    'Science': [
      { id: 'en-sc-1', text: 'Which planet is known as the Red Planet?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], correctAnswer: 'Mars', explanation: 'Mars appears red due to iron oxide on its surface.' },
      { id: 'en-sc-2', text: 'What is the chemical symbol for water?', options: ['O2', 'H2O', 'CO2', 'NaCl'], correctAnswer: 'H2O', explanation: 'Water consists of two hydrogen atoms and one oxygen atom.' },
      { id: 'en-sc-3', text: 'Which gas do humans breathe out most abundantly?', options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Argon'], correctAnswer: 'Carbon Dioxide', explanation: 'During respiration, humans inhale oxygen and exhale carbon dioxide.' },
      { id: 'en-sc-4', text: 'What is the powerhouse of the cell?', options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Vacuole'], correctAnswer: 'Mitochondria', explanation: 'Mitochondria generate most of the chemical energy needed to power the cell\'s biochemical reactions.' },
      { id: 'en-sc-5', text: 'What force keeps us on the ground?', options: ['Magnetism', 'Friction', 'Gravity', 'Tension'], correctAnswer: 'Gravity', explanation: 'Gravity is the force by which a planet or other body draws objects toward its center.' }
    ],
    'Social Science': [
      { id: 'en-ss-1', text: 'Who was the first President of the United States?', options: ['Thomas Jefferson', 'George Washington', 'Abraham Lincoln', 'John Adams'], correctAnswer: 'George Washington', explanation: 'Washington served as the first U.S. President from 1789 to 1797.' },
      { id: 'en-ss-2', text: 'Which is the largest continent on Earth?', options: ['Africa', 'Asia', 'North America', 'Europe'], correctAnswer: 'Asia', explanation: 'Asia is the largest and most populous continent.' },
      { id: 'en-ss-3', text: 'In which country did the Industrial Revolution begin?', options: ['France', 'USA', 'Great Britain', 'Germany'], correctAnswer: 'Great Britain', explanation: 'The Industrial Revolution began in Britain in the 18th century.' },
      { id: 'en-ss-4', text: 'What is the capital city of France?', options: ['Lyon', 'Marseille', 'Paris', 'Nice'], correctAnswer: 'Paris', explanation: 'Paris is the capital and largest city of France.' },
      { id: 'en-ss-5', text: 'Which document is known as the supreme law of India?', options: ['Preamble', 'Constitution', 'Indian Penal Code', 'Magna Carta'], correctAnswer: 'Constitution', explanation: 'The Constitution of India is the supreme law of the land.' }
    ]
  },
  'ta': {
    'Tamil': [
      { id: 'ta-ta-1', text: 'திருக்குறளை இயற்றியவர் யார்?', options: ['கம்பர்', 'திருவள்ளுவர்', 'ஔவையார்', 'பாரதியார்'], correctAnswer: 'திருவள்ளுவர்', explanation: 'திருவள்ளுவர் 1330 குறள்களைக் கொண்ட திருக்குறளை இயற்றினார்.' },
      { id: 'ta-ta-2', text: 'கம்பராமாயணத்தை இயற்றியவர் யார்?', options: ['கம்பர்', 'சேக்கிழார்', 'வில்லிபுத்தூரார்', 'ஒட்டக்கூத்தர்'], correctAnswer: 'கம்பர்', explanation: 'கம்பர் வால்மீகியின் ராமாயணத்தைத் தழுவித் தமிழில் கம்பராமாயணத்தைப் படைத்தார்.' },
      { id: 'ta-ta-3', text: 'எட்டுத்தொகை நூல்களில் ஒன்று எது?', options: ['திருக்குறள்', 'நற்றிணை', 'நாலடியார்', 'ஆசாரக்கோவை'], correctAnswer: 'நற்றிணை', explanation: 'நற்றிணை என்பது எட்டுத்தொகை நூல்களில் முதலாவதாக வைத்து எண்ணப்படும் நூல்.' },
      { id: 'ta-ta-4', text: 'செம்மொழி அந்தஸ்து பெற்ற முதல் இந்திய மொழி எது?', options: ['சமஸ்கிருதம்', 'தமிழ்', 'தெலுங்கு', 'மலையாளம்'], correctAnswer: 'தமிழ்', explanation: 'தமிழ் மொழி 2004-ம் ஆண்டு இந்திய அரசால் செம்மொழியாக அறிவிக்கப்பட்டது.' },
      { id: 'ta-ta-5', text: 'இயல், இசை, நாடகம் ஆகிய மூன்றும் சேர்ந்தது என்ன?', options: ['முத்தமிழ்', 'தனித்தமிழ்', 'செந்தமிழ்', 'கொடுந்தமிழ்'], correctAnswer: 'முத்தமிழ்', explanation: 'இயல், இசை, நாடகம் ஆகிய மூன்றும் முத்தமிழ் என அழைக்கப்படுகிறது.' }
    ],
    'English': [
      { id: 'ta-en-1', text: '"Apple" என்பதன் தமிழ் பொருள் என்ன?', options: ['ஆப்பிள்', 'ஆரஞ்சு', 'திராட்சை', 'மாம்பழம்'], correctAnswer: 'ஆப்பிள்', explanation: 'Apple என்பது ஒரு வகை பழம்.' },
      { id: 'ta-en-2', text: '"Run" என்பதன் சரியான தமிழ் சொல்?', options: ['நட', 'ஓடு', 'குதி', 'அமர்'], correctAnswer: 'ஓடு', explanation: 'Run என்பது ஓடுவதைக் குறிக்கும் ஒரு வினைச்சொல்.' },
      { id: 'ta-en-3', text: '"Sun" என்பது எதைக் குறிக்கிறது?', options: ['நிலவு', 'சூரியன்', 'நட்சத்திரம்', 'மேகம்'], correctAnswer: 'சூரியன்', explanation: 'Sun என்பது சூரியனைக் குறிக்கும் ஆங்கிலச் சொல்.' },
      { id: 'ta-en-4', text: '"School" என்பதன் தமிழ் அர்த்தம்?', options: ['மருத்துவமனை', 'பள்ளி', 'பூங்கா', 'அலுவலகம்'], correctAnswer: 'பள்ளி', explanation: 'School என்பது கல்வி கற்கும் இடமான பள்ளியைக் குறிக்கிறது.' },
      { id: 'ta-en-5', text: '"Friend" என்பதன் தமிழ் பொருள்?', options: ['எதிரி', 'நண்பன்', 'ஆசிரியர்', 'மாணவன்'], correctAnswer: 'நண்பன்', explanation: 'Friend என்பது நண்பனைக் குறிக்கும் ஆங்கிலச் சொல்.' }
    ],
    'Maths': [
      { id: 'ta-ma-1', text: '100 + 150-ன் மதிப்பு என்ன?', options: ['200', '250', '300', '350'], correctAnswer: '250', explanation: '100 மற்றும் 150-ஐக் கூட்டினால் 250 கிடைக்கும்.' },
      { id: 'ta-ma-2', text: 'ஒரு முக்கோணத்தின் கோணங்களின் கூடுதல்?', options: ['90°', '180°', '270°', '360°'], correctAnswer: '180°', explanation: 'எந்தவொரு முக்கோணத்தின் மூன்று கோணங்களின் கூடுதல் 180 டிகிரியாகும்.' },
      { id: 'ta-ma-3', text: '5 x 5-ன் மதிப்பு என்ன?', options: ['20', '25', '30', '35'], correctAnswer: '25', explanation: 'ஐந்தை ஐந்தால் பெருக்கினால் 25 கிடைக்கும்.' },
      { id: 'ta-ma-4', text: 'வட்டத்தின் பரப்பளவு காணும் சூத்திரம்?', options: ['πr²', '2πr', 'bh', 'l x w'], correctAnswer: 'πr²', explanation: 'வட்டத்தின் பரப்பளவு πr² ஆகும்.' },
      { id: 'ta-ma-5', text: 'கனசதுரத்திற்கு எத்தனை முகங்கள் உள்ளன?', options: ['4', '6', '8', '12'], correctAnswer: '6', explanation: 'ஒரு கனசதுரம் ஆறு சமமான சதுர முகங்களைக் கொண்டது.' }
    ],
    'Science': [
      { id: 'ta-sc-1', text: 'ஒளிச்சேர்க்கைக்குத் தேவையான முக்கியமான வாயு எது?', options: ['ஆக்ஸிஜன்', 'கார்பன்-டை-ஆக்ஸைடு', 'நைட்ரஜன்', 'ஹைட்ரஜன்'], correctAnswer: 'கார்பன்-டை-ஆக்ஸைடு', explanation: 'தாவரங்கள் ஒளிச்சேர்க்கையின் போது கார்பன்-டை-ஆக்ஸைடை எடுத்துக்கொள்கின்றன.' },
      { id: 'ta-sc-2', text: 'மனித உடலின் மிகப்பெரிய உறுப்பு எது?', options: ['இதயம்', 'மூளை', 'தோல்', 'கல்லீரல்'], correctAnswer: 'தோல்', explanation: 'மனித உடலின் வெளிப்பகுதியை மூடியிருக்கும் தோல் மிகப்பெரிய உறுப்பாகும்.' },
      { id: 'ta-sc-3', text: 'நீரின் கொதிநிலை எவ்வளவு?', options: ['50°C', '80°C', '100°C', '120°C'], correctAnswer: '100°C', explanation: 'தூய நீர் கடல் மட்டத்தில் 100 டிகிரி செல்சியஸில் கொதிக்கும்.' },
      { id: 'ta-sc-4', text: 'வைட்டமின் C குறைபாட்டால் வரும் நோய்?', options: ['பெரிபெரி', 'ரிக்கெட்ஸ்', 'ஸ்கர்வி', 'மாலைக்கண்'], correctAnswer: 'ஸ்கர்வி', explanation: 'வைட்டமின் C குறைபாட்டால் ஈறுகளில் இரத்தம் வடிதல் போன்ற ஸ்கர்வி நோய் ஏற்படும்.' },
      { id: 'ta-sc-5', text: 'மின்சாரத்தைக் கண்டுபிடித்தவர் யார்?', options: ['நியூட்டன்', 'ஐன்ஸ்டீன்', 'தாமஸ் ஆல்வா எடிசன்', 'பெஞ்சமின் பிராங்க்ளின்'], correctAnswer: 'பெஞ்சமின் பிராங்க்ளின்', explanation: 'பெஞ்சமின் பிராங்க்ளின் மின்னல் பற்றிய ஆய்வுகள் மூலம் மின்சாரத்தை வெளிப்படுத்தினார்.' }
    ],
    'Social Science': [
      { id: 'ta-ss-1', text: 'இந்தியாவின் முதல் சுதந்திரப் போர் எப்போது நடைபெற்றது?', options: ['1857', '1942', '1947', '1885'], correctAnswer: '1857', explanation: '1857-ம் ஆண்டு நடைபெற்ற சிப்பாய் கலகம் இந்தியாவின் முதல் சுதந்திரப் போராகக் கருதப்படுகிறது.' },
      { id: 'ta-ss-2', text: 'உலகிலேயே மிகப்பெரிய ஜனநாயக நாடு எது?', options: ['அமெரிக்கா', 'சீனா', 'இந்தியா', 'ரஷ்யா'], correctAnswer: 'இந்தியா', explanation: 'இந்தியா உலகிலேயே அதிக வாக்காளர்களைக் கொண்ட மிகப்பெரிய ஜனநாயக நாடாகும்.' },
      { id: 'ta-ss-3', text: 'தமிழகத்தின் தலைநகரம் எது?', options: ['மதுரை', 'கோவை', 'சென்னை', 'திருச்சி'], correctAnswer: 'சென்னை', explanation: 'சென்னை தமிழகத்தின் தலைநகரமாகவும் மிகப்பெரிய நகரமாகவும் உள்ளது.' },
      { id: 'ta-ss-4', text: 'உலகின் மிக உயரமான சிகரம் எது?', options: ['கே2', 'எவரெஸ்ட்', 'கஞ்சன்ஜங்கா', 'ஆனைமுடி'], correctAnswer: 'எவரெஸ்ட்', explanation: 'இமயமலையில் உள்ள எவரெஸ்ட் சிகரம் உலகின் மிக உயரமான இடமாகும்.' },
      { id: 'ta-ss-5', text: 'ராஜ்யசபாவின் பதவி காலம் எத்தனை ஆண்டுகள்?', options: ['4', '5', '6', '7'], correctAnswer: '6', explanation: 'ராஜ்யசபா உறுப்பினர்களின் பதவி காலம் 6 ஆண்டுகள் ஆகும்.' }
    ]
  },
  'hi': {
    'Tamil': [
      { id: 'hi-ta-1', text: 'तमिल का "कुरुक्षेत्र" किसे कहा जाता है?', options: ['तिरुक्कुरल', 'कम्बरामायण', 'शिल्पधिकारम', 'पुरनानुरु'], correctAnswer: 'कम्बरामायण', explanation: 'कम्बरामायण में युद्ध के विस्तृत वर्णन के कारण इसे तमिल साहित्य का कुरुक्षेत्र कहा जा सकता है।' },
      { id: 'hi-ta-2', text: 'तमिलनाडु का राज्य नृत्य कौन सा है?', options: ['कथक', 'भरतनाट्यम', 'कुचिपुड़ी', 'ओडिसी'], correctAnswer: 'भरतनाट्यम', explanation: 'भरतनाट्यम तमिलनाडु की प्रसिद्ध शास्त्रीय नृत्य शैली है।' },
      { id: 'hi-ta-3', text: '"पोंगल" त्यौहार किस महीने में मनाया जाता है?', options: ['जनवरी', 'मार्च', 'अक्टूबर', 'दिसंबर'], correctAnswer: 'जनवरी', explanation: 'पोंगल तमिल फसल उत्सव है जो जनवरी के मध्य में मनाया जाता है।' },
      { id: 'hi-ta-4', text: 'तमिल भाषा की लिपि क्या कहलाती है?', options: ['देवनागरी', 'तमिल लिपि', 'ब्रह्मी', 'खरोष्ठी'], correctAnswer: 'तमिल लिपि', explanation: 'तमिल भाषा की अपनी विशिष्ट लिपि है जिसे तमिल लिपि कहा जाता है।' },
      { id: 'hi-ta-5', text: 'तिरुवल्लुवर की प्रतिमा कहाँ स्थित है?', options: ['चेन्नई', 'मदुराई', 'कन्याकुमारी', 'रामेश्वरम'], correctAnswer: 'कन्याकुमारी', explanation: 'कन्याकुमारी में समुद्र के बीच में तिरुवल्लुवर की विशाल प्रतिमा है।' }
    ],
    'English': [
      { id: 'hi-en-1', text: '"Book" का हिंदी अनुवाद क्या है?', options: ['कलम', 'किताब', 'मेज', 'कुर्सी'], correctAnswer: 'किताब', explanation: 'Book को हिंदी में किताब या पुस्तक कहते हैं।' },
      { id: 'hi-en-2', text: '"Vowel" को हिंदी में क्या कहते हैं?', options: ['व्यंजन', 'स्वर', 'शब्द', 'वाक्य'], correctAnswer: 'स्वर', explanation: 'अंग्रेजी में A, E, I, O, U स्वर (Vowels) कहलाते हैं।' },
      { id: 'hi-en-3', text: '"Sentence" का अर्थ क्या है?', options: ['अक्षर', 'शब्द', 'वाक्य', 'कहानी'], correctAnswer: 'वाक्य', explanation: 'शब्दों के सार्थक समूह को वाक्य (Sentence) कहते हैं।' },
      { id: 'hi-en-4', text: '"Knowledge" का विलोम शब्द (अंग्रेजी में)?', options: ['Wisdom', 'Ignorance', 'Learning', 'Smart'], correctAnswer: 'Ignorance', explanation: 'Knowledge (ज्ञान) का उल्टा Ignorance (अज्ञानता) होता है।' },
      { id: 'hi-en-5', text: '"Beautiful" का समानार्थी (Synonym) क्या है?', options: ['Ugly', 'Pretty', 'Mean', 'Sad'], correctAnswer: 'Pretty', explanation: 'Beautiful और Pretty दोनों का अर्थ सुंदर होता है।' }
    ],
    'Maths': [
      { id: 'hi-ma-1', text: 'शून्य (Zero) का आविष्कार किस देश में हुआ?', options: ['चीन', 'यूनान', 'भारत', 'मिस्र'], correctAnswer: 'भारत', explanation: 'प्राचीन भारतीय गणितज्ञों ने शून्य की अवधारणा विकसित की थी।' },
      { id: 'hi-ma-2', text: '99 + 1 कितना होता है?', options: ['10', '100', '1000', '101'], correctAnswer: '100', explanation: '99 और 1 का योग 100 होता है।' },
      { id: 'hi-ma-3', text: 'एक त्रिभुज में कितने कोने होते हैं?', options: ['2', '3', '4', '5'], correctAnswer: '3', explanation: 'त्रिभुज (Triangle) के तीन शीर्ष या कोने होते हैं।' },
      { id: 'hi-ma-4', text: '10 का 10% कितना होगा?', options: ['1', '10', '0.1', '100'], correctAnswer: '1', explanation: '10 का 10% (10/100 * 10) = 1 होता है।' },
      { id: 'hi-ma-5', text: 'सबसे छोटी अभाज्य संख्या (Prime number) कौन सी है?', options: ['0', '1', '2', '3'], correctAnswer: '2', explanation: '2 सबसे छोटी और एकमात्र सम अभाज्य संख्या है।' }
    ],
    'Science': [
      { id: 'hi-sc-1', text: 'मानव शरीर में कुल कितनी हड्डियाँ होती हैं?', options: ['200', '206', '208', '210'], correctAnswer: '206', explanation: 'एक वयस्क मानव शरीर में 206 हड्डियाँ होती हैं।' },
      { id: 'hi-sc-2', text: 'पेड़-पौधे अपना भोजन किस प्रक्रिया से बनाते हैं?', options: ['श्वसन', 'पाचन', 'प्रकाश संश्लेषण', 'उत्सर्जन'], correctAnswer: 'प्रकाश संश्लेषण', explanation: 'प्रकाश संश्लेषण (Photosynthesis) वह प्रक्रिया है जिससे पौधे सूर्य के प्रकाश में भोजन बनाते हैं।' },
      { id: 'hi-sc-3', text: 'सौर मंडल का सबसे बड़ा ग्रह कौन सा है?', options: ['पृथ्वी', 'मंगल', 'बृहस्पति', 'शनि'], correctAnswer: 'बृहस्पति', explanation: 'बृहस्पति (Jupiter) हमारे सौर मंडल का सबसे विशाल ग्रह है।' },
      { id: 'hi-sc-4', text: 'विद्युत बल्ब का फिलामेंट किसका बना होता है?', options: ['लोहा', 'तांबा', 'टंगस्टन', 'एल्युमिनियम'], correctAnswer: 'टंगस्टन', explanation: 'टंगस्टन का गलनांक बहुत उच्च होता है, इसलिए इसे फिलामेंट में उपयोग किया जाता है।' },
      { id: 'hi-sc-5', text: 'आयोडीन की कमी से कौन सा रोग होता है?', options: ['मधुमेह', 'घेंघा', 'एनीमिया', 'कैंसर'], correctAnswer: 'घेंघा', explanation: 'आयोडीन की कमी से गर्दन में घेंघा (Goitre) रोग हो जाता है।' }
    ],
    'Social Science': [
      { id: 'hi-ss-1', text: 'भारत का संविधान कब लागू हुआ?', options: ['1947', '1948', '1949', '1950'], correctAnswer: '1950', explanation: '26 जनवरी 1950 को भारत का संविधान लागू हुआ, जिसे गणतंत्र दिवस के रूप में मनाया जाता है।' },
      { id: 'hi-ss-2', text: 'ताजमहल किस शहर में स्थित है?', options: ['दिल्ली', 'जयपुर', 'आगरा', 'लखनऊ'], correctAnswer: 'आगरा', explanation: 'ताजमहल उत्तर प्रदेश के आगरा शहर में यमुना नदी के किनारे स्थित है।' },
      { id: 'hi-ss-3', text: 'क्षेत्रफल की दृष्टि से भारत का सबसे बड़ा राज्य?', options: ['उत्तर प्रदेश', 'मध्य प्रदेश', 'राजस्थान', 'महाराष्ट्र'], correctAnswer: 'राजस्थान', explanation: 'राजस्थान भारत का सबसे बड़ा राज्य (क्षेत्रफल में) है।' },
      { id: 'hi-ss-4', text: 'गांधी जी को "राष्ट्रपिता" सबसे पहले किसने कहा?', options: ['सुभाष चंद्र बोस', 'जवाहरलाल नेहरू', 'रवींद्रनाथ टैगोर', 'सरदार पटेल'], correctAnswer: 'सुभाष चंद्र बोस', explanation: 'सुभाष चंद्र बोस ने आजाद हिंद रेडियो से गांधी जी को संबोधित करते हुए पहली बार "राष्ट्रपिता" कहा था।' },
      { id: 'hi-ss-5', text: 'विश्व का सबसे गहरा महासागर कौन सा है?', options: ['हिंद महासागर', 'प्रशांत महासागर', 'अटलांटिक महासागर', 'आर्कटिक महासागर'], correctAnswer: 'प्रशांत महासागर', explanation: 'प्रशांत महासागर दुनिया का सबसे बड़ा और गहरा महासागर है।' }
    ]
  }
};

export const getFallbackQuiz = (language: string, topic: string): Question[] | null => {
  const langData = OFFLINE_QUIZZES[language] || OFFLINE_QUIZZES['en'];
  // If the specific topic exists in our offline database, return it.
  // Otherwise, return any available topic for that language or null.
  return langData[topic] || Object.values(langData)[0] || null;
};
