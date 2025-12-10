import { MapPin, Phone, Clock, Mail } from 'lucide-react';

export function Branches() {
  const branches = [
    {
      city: 'Medan',
      address: 'Jl. Gatot Subroto No. 123, Medan',
      phone: '+62 813-6228-3542',
      email: 'medan.udmexico@gmail.com',
      hours: 'Senin - Sabtu: 08:00 - 17:00',
      mapUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127643.34181054936!2d98.58193924335938!3d3.5951956!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30312e5b0e0a3b1d%3A0x4e3e52a90d7f8c6a!2sMedan%2C%20North%20Sumatra!5e0!3m2!1sen!2sid!4v1234567890123',
    },
    {
      city: 'Batam',
      address: 'Jl. Ahmad Yani No. 456, Batam',
      phone: '+62 812-7770-2044',
      email: 'batam.udmexico@gmail.com',
      hours: 'Senin - Sabtu: 08:00 - 17:00',
      mapUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d255302.8770732!2d103.88743545!3d1.0456045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31d98bf87598ffe5%3A0xf2065c9816a909a!2sBatam%2C%20Riau%20Islands!5e0!3m2!1sen!2sid!4v1234567890123',
    },
    {
      city: 'Balige',
      address: 'Jl. Sisingamangaraja No. 789, Balige',
      phone: '+62 813-9703-6030',
      email: 'balige.udmexico@gmail.com',
      hours: 'Senin - Sabtu: 08:00 - 17:00',
      mapUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63809.88516543!2d99.01744425!3d2.3317545!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x302df53e8c1c6c3d%3A0x2e6f8c91e1f3e1e9!2sBalige%2C%20North%20Sumatra!5e0!3m2!1sen!2sid!4v1234567890123',
    },
    {
      city: 'Samosir',
      address: 'Jl. Toba No. 321, Samosir',
      phone: '+62 852-2143-0798',
      email: 'samosir.udmexico@gmail.com',
      hours: 'Senin - Sabtu: 08:00 - 17:00',
      mapUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d255302.8770732!2d98.63823545!3d2.6056045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30320c0a32a7fed7%3A0x1a2b3c4d5e6f7a8b!2sSamosir%20Regency%2C%20North%20Sumatra!5e0!3m2!1sen!2sid!4v1234567890123',
    },
  ];

  const handleContact = (phone: string) => {
    window.open(`https://wa.me/${phone.replace(/[^0-9]/g, '')}`, '_blank');
  };

  return (
    <section
      id="cabang"
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-gray-900 mb-4">Cabang Kami</h2>
          <p className="text-gray-600">UD.Mexico hadir di berbagai kota untuk melayani kebutuhan furniture Anda</p>
        </div>

        {/* Branches Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {branches.map((branch, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* Map */}
              <div className="h-64 bg-gray-100">
                <iframe
                  src={branch.mapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map ${branch.city}`}
                ></iframe>
              </div>

              {/* Branch Info */}
              <div className="p-6">
                <h3 className="text-gray-900 mb-4">{branch.city}</h3>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3 text-gray-600">
                    <MapPin className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span>{branch.address}</span>
                  </div>

                  <div className="flex items-center gap-3 text-gray-600">
                    <Phone className="w-5 h-5 text-amber-600 flex-shrink-0" />
                    <a
                      href={`tel:${branch.phone}`}
                      className="hover:text-amber-600"
                    >
                      {branch.phone}
                    </a>
                  </div>

                  <div className="flex items-center gap-3 text-gray-600">
                    <Mail className="w-5 h-5 text-amber-600 flex-shrink-0" />
                    <a
                      href={`mailto:${branch.email}`}
                      className="hover:text-amber-600"
                    >
                      {branch.email}
                    </a>
                  </div>

                  <div className="flex items-start gap-3 text-gray-600">
                    <Clock className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span>{branch.hours}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleContact(branch.phone)}
                    className="flex-1 bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    Hubungi via WhatsApp
                  </button>
                  <a
                    href={branch.mapUrl.replace('embed?', 'search/?api=1&query=')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 border-2 border-amber-600 text-amber-600 rounded-lg hover:bg-amber-50 transition-colors flex items-center justify-center"
                  >
                    <MapPin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
