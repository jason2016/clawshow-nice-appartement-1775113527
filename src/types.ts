export const SITE_DATA = {
  "siteName": "Nice Appartement",
  "contactEmail": "puflorent@gmail.com",
  "contactPhone": "+33 6 42 98 45 35",
  "currency": "€",
  "language": "fr",
  "properties": [
    {
      "name": "Appartement 2 chambres - Nice",
      "location": "Nice, Côte d'Azur, France",
      "description": "Bel appartement de 2 chambres idéalement situé à Nice, sur la magnifique Côte d'Azur. Profitez du soleil méditerranéen, de la Promenade des Anglais et du charme de la vieille ville à deux pas de votre logement. Parfait pour un séjour en famille ou entre amis.",
      "bedrooms": 2,
      "bathrooms": 1,
      "maxGuests": 4,
      "pricePerNight": 150,
      "amenities": [
        "Wi-Fi",
        "Climatisation",
        "Cuisine équipée",
        "Linge de maison",
        "Proche plages",
        "Vieille ville à proximité"
      ]
    }
  ]
};

export type SiteData = typeof SITE_DATA;
