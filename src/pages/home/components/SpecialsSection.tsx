export default function SpecialsSection() {
  const prices = [
    {
      title: 'Lash Extensions – Neusets',
      badge: 'LASHES',
      badgeColor: 'bg-[#CDB8A6]',
      groups: [
        { label: 'Classic Lashes', price: '80€' },
        { label: 'Soft Volume', price: '85€' },
        { label: 'Wet Lashes', price: '90€' },
        { label: 'Wispy Volume', price: '90€' },
      ],
      subTitle: 'Auffüllen',
      subGroups: [
        { label: '2 Wochen', price: '45€' },
        { label: '3 Wochen', price: '50€' },
        { label: '4 Wochen', price: '55€' },
      ]
    },

    {
      title: 'Medium & Extrem Volume',
      badge: 'VOLUME',
      badgeColor: 'bg-[#E5D8CC]',
      groups: [
        { label: 'Medium Volume (Neuset)', price: '95€' },
        { label: 'Extrem Volume (Neuset)', price: '105€' },
      ],
      subTitle: 'Auffüllen',
      subGroups: [
        { label: '2 Wochen', price: '50€' },
        { label: '3 Wochen', price: '55€' },
        { label: '4 Wochen', price: '60€' },
      ]
    },

    {
      title: 'Brows & Lashlift',
      badge: 'BROWS',
      badgeColor: 'bg-[#A08163]',
      groups: [
        { label: 'Browlift', price: '40€' },
        { label: '+ Farbe', price: '10€' },
        { label: '+ Zupfen', price: '15€' },
        { label: 'Lashlift', price: '45€' },
        { label: 'inkl. Keratin & Pflege', price: '' },
        { label: '+ Farbe', price: '10€' },
        { label: 'Browlift & Lashlift Kombi', price: '75€' },
      ]
    },

    {
      title: 'Facials',
      badge: 'FACIALS',
      badgeColor: 'bg-[#D9C9BF]',
      groups: [
        { label: 'Classic Facial', price: '59€' },
        {
          label: 'Hautanalyse, Reinigung, Enzympeeling, Dampfbad, Ausreinigung, Maske, LED-Lichttherapie, Abschluss',
          price: ''
        },

        { label: 'Hydrafacial', price: '79€' },
        {
          label: 'Aquafacial, Peeling, Ausreinigung, LED, Maske, Abschluss',
          price: ''
        },

        { label: 'Glow Facial', price: '99€' },
        {
          label: 'Microneedling + 2 Wirkstoffe, Maske, Abschluss',
          price: ''
        },

        { label: 'Royal Facial', price: '120€' },
        {
          label: 'Aquafacial, Peeling, Microneedling, LED, Maske, Abschluss',
          price: ''
        }
      ]
    }
  ];

  return (
    <section id="prices" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ fontFamily: 'Cormorant Garamond, serif', color: '#2E2A27' }}
          >
            Preisübersicht
          </h2>
          <p
            className="text-xl max-w-3xl mx-auto"
            style={{ fontFamily: 'Inter, sans-serif', color: '#2E2A27' }}
          >
            Alle Preise für Lashes, Brows & Facials – transparent & übersichtlich.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {prices.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] flex flex-col"
            >
              <div className="px-6 py-5 flex flex-col flex-1">
                <div
                  className={`mb-3 w-fit ${item.badgeColor} text-white rounded-full px-4 py-1 text-xs font-bold uppercase tracking-wide`}
                >
                  {item.badge}
                </div>

                <h3
                  className="text-2xl md:text-3xl font-semibold mb-4"
                  style={{ fontFamily: 'Cormorant Garamond, serif', color: '#2E2A27' }}
                >
                  {item.title}
                </h3>

                <div className="mb-4">
                  {item.groups.map((g, i) => (
                    <div
                      key={i}
                      className={`py-1.5 ${i > 0 ? 'border-t border-gray-100' : ''}`}
                    >
                      {g.price ? (
                        <div
                          className="flex justify-between text-base md:text-lg"
                          style={{ fontFamily: 'Inter, sans-serif', color: '#2E2A27' }}
                        >
                          <span>{g.label}</span>
                          <span>{g.price}</span>
                        </div>
                      ) : (
                        <p
                          className="text-sm leading-snug md:text-base md:leading-snug pr-4"
                          style={{ fontFamily: 'Inter, sans-serif', color: '#4B4641' }}
                        >
                          {g.label}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {item.subGroups && (
                  <div className="pt-4 mt-2 border-t border-gray-200">
                    <p
                      className="uppercase text-sm font-bold opacity-70 mb-2"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {item.subTitle}
                    </p>

                    {item.subGroups.map((s, i) => (
                      <div
                        key={i}
                        className="flex justify-between text-base md:text-lg mb-1"
                        style={{ fontFamily: 'Inter, sans-serif', color: '#2E2A27' }}
                      >
                        <span>{s.label}</span>
                        <span>{s.price}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
