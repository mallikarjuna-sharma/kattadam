import kd360Badge from "@/assets/images/kd360-badge.png";

/** KD360degree — customer support line (India). */
export const KD360_NAME = "KD360degree";
export const KD360_LOGO_SRC = kd360Badge;
export const KD360_PHONE_DISPLAY = "9944994103";
export const KD360_PHONE_E164 = "+919944994103";
export const KD360_TEL_HREF = "tel:+919944994103";
export const KD360_GSTIN = "33DFXPK6981PIZ7";

/** Default message pre-filled when a visitor opens WhatsApp from the site. */
export const KD360_WHATSAPP_MESSAGE = "Hi, I'm looking for a consultation in Kattadam.";
/** Opens a WhatsApp chat with the support number, message pre-filled. */
export const KD360_WHATSAPP_HREF = `https://wa.me/${KD360_PHONE_E164.replace(/\D/g, "")}?text=${encodeURIComponent(KD360_WHATSAPP_MESSAGE)}`;
