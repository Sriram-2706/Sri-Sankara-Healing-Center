import type { Locale, TreatmentId } from '../config/site';

type Treatment = {
  name: string;
  label: string;
  image?: string;
  // Add practitioner-approved copy in each language, in the site's section order.
  sections?: readonly [string, string, string, string];
};

export const treatments: Record<Locale, Record<TreatmentId, Treatment>> = {
  en: {
    acupuncture: { name: 'Acupuncture', label: 'Needle-based complementary therapy' },
    acupressure: { name: 'Acupressure', label: 'Manual pressure-point therapy' },
    'gua-sha': { name: 'Gua Sha Therapy', label: 'Traditional tool-assisted technique' },
    cupping: { name: 'Cupping Therapy', label: 'Dry cupping' },
    'cosmetic-acupuncture': { name: 'Cosmetic Acupuncture', label: 'Facial acupuncture' },
    aromatherapy: { name: 'Aromatherapy', label: 'A complementary practice using aromatic oils' },
    hijama: { name: 'Hijama Therapy (Wet Cupping)', label: 'Wet cupping' },
  },
  ta: {
    acupuncture: { name: 'அக்குபங்சர்', label: 'ஊசிகளைப் பயன்படுத்தும் துணைச் சிகிச்சை' },
    acupressure: { name: 'அக்குபிரஷர்', label: 'உடலின் குறிப்பிட்ட புள்ளிகளில் கையால் அழுத்தம் கொடுக்கும் முறை' },
    'gua-sha': { name: 'குவா ஷா சிகிச்சை', label: 'கருவியைப் பயன்படுத்தும் பாரம்பரிய முறை' },
    cupping: { name: 'கப்பிங் சிகிச்சை', label: 'உலர் கப்பிங்' },
    'cosmetic-acupuncture': { name: 'அழகுப் பராமரிப்பு அக்குபங்சர்', label: 'முகத்திற்கான அக்குபங்சர்' },
    aromatherapy: { name: 'அரோமாதெரபி', label: 'நறுமண எண்ணெய்களைப் பயன்படுத்தும் துணைச் சிகிச்சை' },
    hijama: { name: 'ஹிஜாமா சிகிச்சை (ஈரக் கப்பிங்)', label: 'ஈரக் கப்பிங்' },
  },
};
