export const clinic = {
  name: 'Sri Sankara Natural Healing Center',
  phone: '+91 94449 60341',
  telephone: '+919444960341',
  instagram: 'https://www.instagram.com/sri.sankarahc/',
  maps: 'https://www.google.com/maps/search/?api=1&query=Sri+Sankara+Natural+Healing+Center&query_place_id=ChIJ51bB6t5dUjoR0deMVBAifKI',
  postalCode: '600091',
  address: {
    en: ['1290, Dr. Ambedkar Salai', 'Opposite Vinayaka Medicals', 'Raja Rajeswari Nagar, Rajalakshmi Nagar', 'Madipakkam, Chennai', 'Tamil Nadu – 600091, India'],
    ta: ['1290, டாக்டர் அம்பேத்கர் சாலை', 'விநாயகா மெடிக்கல்ஸ் எதிரில்', 'ராஜ ராஜேஸ்வரி நகர், ராஜலட்சுமி நகர்', 'மடிப்பாக்கம், சென்னை', 'தமிழ்நாடு – 600091, இந்தியா'],
  },
  practitioner: {
    name: { en: 'Aparna Nagarajan', ta: 'அபர்ணா நாகராஜன்' },
    title: { en: 'Acupuncture & Natural Healing Practitioner', ta: 'அக்குபங்சர் மற்றும் இயற்கை சிகிச்சை நிபுணர்' },
    preferredName: 'Dr. Aparna Nagarajan, MD, PhD',
    reportedCredentials: ['Diploma in Acupuncture', 'MD in Acupuncture', 'PhD in Acupuncture'],
    credentialInstitution: 'ATAMA',
    reportedTraining: ['Cupping Therapy', 'Aromatherapy'],
    years: 5,
    verified: false,
  },
  // JavaScript weekday numbers, Sunday = 0.
  sessions: {
    morning: { hours: '10:00 AM – 1:00 PM', days: [1, 2, 3, 4, 5, 6] },
    evening: { hours: '5:00 PM – 8:00 PM', days: [1, 2, 3, 4, 5, 6] },
  },
  images: {
    logo: '',
    exterior: '',
    reception: '',
    room: '',
    equipment: '',
    practitioner: '',
  },
};

export const whatsapp = `https://wa.me/${clinic.telephone.replace(/\D/g, '')}`;
