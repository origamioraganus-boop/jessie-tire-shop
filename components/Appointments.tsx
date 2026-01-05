'use client';

export default function Appointments() {
  const handleBookAppointment = () => {
    window.open('https://calendly.com', '_blank');
  };

  return (
    <section id="appointments" className="py-16 bg-gradient-to-br from-zinc-950 to-zinc-900">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Book Your Appointment</h2>
          <p className="text-lg text-zinc-300 mb-8">
            Ready to find the perfect tires for your vehicle? Schedule an appointment with 
            one of our tire experts. We'll help you choose the right tires and get you 
            back on the road safely.
          </p>
          <div className="bg-zinc-950/60 border border-zinc-800 rounded-lg shadow-lg p-8">
            <p className="text-zinc-300 mb-6">
              Click below to view our available appointment times on Calendly:
            </p>
            <button
              onClick={handleBookAppointment}
              className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-500 transition-colors font-semibold text-lg"
            >
              📅 Book Appointment on Calendly
            </button>
          </div>
          <div className="mt-8 text-sm text-zinc-400">
            <p>
              <strong>Walk-ins welcome!</strong> But appointments are recommended to ensure 
              we can give you our full attention.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

