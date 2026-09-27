/**
 * Central Brand Configuration
 * 
 * IMPORTANT CONTENT RULE:
 * Do not invent business information. All placeholders below are clearly identifiable.
 * When real information is available, replace the placeholders in this single file.
 */

export interface BrandConfig {
  brandName: string;
  tagline: string;
  subHeadline: string;
  whatsappNumber: string;
  instagramHandle: string;
  tiktokHandle: string;
  email: string;
  location: string;
  currency: string;
}

export const BRAND_CONFIG: BrandConfig = {
  brandName: "AMRA WEARS",
  tagline: "MODERN. ELEGANT. MADE FOR YOU.",
  subHeadline: "Contemporary fashion designed and carefully crafted for those who want to stand out.",
  whatsappNumber: "+251-912-345-678",
  instagramHandle: "instagram.com/amrawears",
  tiktokHandle: "tiktok.com/@amrawears",
  email: "amra@amrawears.com",
  location: "Betel, Addis Ababa, Ethiopia",
  currency: "ETB",
};

/**
 * Generate a pre-filled WhatsApp link based on intent and optional garment name
 */
export function getWhatsAppLink(intent: 'general' | 'product' | 'custom', detail?: string): string {
  let message = "";
  
  switch (intent) {
    case 'product':
      message = `Hello, I'm interested in ${detail || '[DESIGN NAME]'}. I'd like to know more about availability, customization and pricing.`;
      break;
    case 'custom':
      message = `Hello, I would like to inquire about a custom clothing order. I have specific design and measurement preferences to discuss.`;
      break;
    case 'general':
    default:
      message = `Hello, I'm visiting the [BRAND NAME] website and would like to learn more about your designs and custom orders.`;
      break;
  }

  // If whatsappNumber is still placeholder, use a simulated click-to-chat action or standard wa.me format
  const phone = BRAND_CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
  const encodedMsg = encodeURIComponent(message);
  
  if (!phone || BRAND_CONFIG.whatsappNumber.includes('[')) {
    // Return a safe placeholder link or simulated wa.me link
    return `https://wa.me/?text=${encodedMsg}`;
  }
  
  return `https://wa.me/${phone}?text=${encodedMsg}`;
}
