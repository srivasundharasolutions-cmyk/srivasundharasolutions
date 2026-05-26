import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

interface CtaButtonProps {
  to: string;
  label: string;
  ocid: string;
}

export function CtaButton({ to, label, ocid }: CtaButtonProps) {
  return (
    <Link to={to}>
      <button
        type="button"
        className="text-white font-bold px-8 py-3 rounded-lg text-sm shadow-md hover:opacity-90 transition-opacity"
        style={{
          background:
            "linear-gradient(135deg, #FF2D8D 0%, #FF7A00 50%, #FFC400 100%)",
        }}
        data-ocid={ocid}
      >
        {label}
      </button>
    </Link>
  );
}

interface WhatsAppButtonProps {
  ocid: string;
}

export function WhatsAppButton({ ocid }: WhatsAppButtonProps) {
  return (
    <a
      href="https://wa.me/919398241974?text=Hi%20Sri%20Vasundhara%20Solutions%2C%20I%20need%20digital%20marketing%20services"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-white font-bold px-8 py-3 rounded-lg text-sm shadow-md hover:opacity-90 transition-opacity"
      style={{
        background: "linear-gradient(135deg, #4CCB3B 0%, #00C2FF 100%)",
      }}
      data-ocid={ocid}
    >
      <MessageCircle className="h-4 w-4" /> WhatsApp Us
    </a>
  );
}
