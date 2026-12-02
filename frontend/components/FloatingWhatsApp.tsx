import styles from "./FloatingWhatsApp.module.css";
import { whatsappUrl } from "../lib/services";

export default function FloatingWhatsApp() {
  return (
    <a
      className={styles.button}
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Draxvane on WhatsApp"
      title="Chat on WhatsApp"
    >
      <svg className={styles.icon} aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.04 2a9.96 9.96 0 0 0-8.57 15.04L2 22l5.09-1.34A9.96 9.96 0 1 0 12.04 2Zm0 18.14a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.03.79.81-2.95-.19-.3a8.18 8.18 0 1 1 6.89 3.78h-.01Zm4.48-6.13c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.55.13-.16.24-.63.79-.77.95-.14.16-.28.18-.53.06-.24-.12-1.02-.37-1.95-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.15-.45.1-.67.22-.22.49-.56.6-.82.12-.25.08-.46-.04-.67-.12-.2-.55-1.32-.75-1.8-.2-.48-.4-.41-.55-.42h-.46c-.16 0-.42.06-.64.3-.22.24-.85.83-.85 2.02s.87 2.34.99 2.5c.12.16 1.71 2.61 4.15 3.65.58.25 1.03.4 1.39.52.58.18 1.11.15 1.54.09.47-.07 1.4-.57 1.6-1.12.2-.55.2-1.03.14-1.13-.06-.1-.22-.16-.47-.28Z" />
      </svg>
      <span className={styles.tooltip} aria-hidden="true">Chat with us</span>
    </a>
  );
}
