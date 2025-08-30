'use client';

export default function WhatsAppButton() {
  const phoneNumber = "690220944";
  const message = "Hola, me gustaría solicitar información sobre sus servicios de vaciado de pisos en Barcelona.";
  
  const handleWhatsAppClick = () => {
    const whatsappUrl = `https://wa.me/34${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110 z-50 cursor-pointer"
      aria-label="Contactar por WhatsApp"
    >
      <div className="w-8 h-8 flex items-center justify-center">
        <i className="ri-whatsapp-line text-2xl"></i>
      </div>
    </button>
  );
}