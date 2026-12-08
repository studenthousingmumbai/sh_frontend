// components/data/nearbyConveniences.js
//
// Keys MUST match each listing's slug exactly (the part after /listing/ in the URL).

const cat = (title, icon, places) => ({
  title,
  icon,
  places: places.map(([name, time]) => ({ name, time })),
});

const GROCERIES = "Groceries & Essentials";
const PHARMACY = "Pharmacy & Healthcare";
const CAFES = "Cafés & Restaurants";
const TRANSPORT = "Transport & Connectivity";
const PARKS = "Parks & Recreation";

const nearbyConveniencesData = {
  // ---------------- ASTON ----------------
  "aston-by-student-housing": {
    heading: "Location & Nearby Conveniences",
    intro:
      "Located in Cuffe Parade, South Mumbai, Aston offers convenient access to grocery stores, pharmacies, cafés, public transport and nearby outdoor spaces.",
    categories: [
      cat("Groceries & Essentials", "groceries", [
        ["King Plaza Supermarket", "6 mins walk"],
        ["Nature's Basket", "8 mins walk"],
        ["Student General Stores", "5 mins walk"],
      ]),
      cat("Pharmacy", "pharmacy", [
        ["Phalke Chemist", "6 mins walk"],
        ["Noble Plus", "6 mins walk"],
      ]),
      cat("Cafés & Restaurants", "cafes", [
        ["Third Wave Coffee", "10 mins walk"],
        ["Flamboyanté", "8 mins walk"],
        ["Trattoria", "10 mins walk"],
      ]),
      cat("Metro Connectivity", "metro", [
        ["Cuffe Parade Metro Station", "2 mins walk"],
      ]),
      cat("Parks & Outdoor Spaces", "parks", [
        ["Colaba Woods Garden", "5 mins walk"],
        ["Cuffe Parade Park", "8 mins walk"],
        ["Sagar Upvan", "15 mins walk"],
      ]),
    ],
  },

  // ---------------- ATLANTIS ----------------
  "atlantis-by-student-housing": {
    heading: "Location & Nearby Conveniences",
    intro:
      "Located in Juhu, Mumbai, Atlantis offers convenient access to everyday essentials, healthcare facilities, cafés, public transport and recreational spaces.",
    categories: [
      cat(GROCERIES, "groceries", [
        ["Nature's Basket", "12–15 mins"],
        ["Sahakari Bhandar Signature", "10–12 mins"],
        ["Nut & Pulse Super Shoppe", "10–12 mins"],
      ]),
      cat(PHARMACY, "pharmacy", [
        ["Vidya Chemist", "5–7 mins"],
        ["Welcome Medical & General Stores", "10–12 mins"],
        ["Cooper Hospital", "6–8 mins"],
        ["Nanavati Max Super Speciality Hospital", "12–15 mins"],
      ]),
      cat(CAFES, "cafes", [
        ["Starbucks", "In the building"],
        ["Theobroma", "In the building"],
      ]),
      cat(TRANSPORT, "metro", [
        ["Vile Parle Railway Station", "10–12 mins"],
        ["Juhu Beach Bus Station", "3–5 mins"],
        ["CSMIA Domestic Metro Station", "8–12 mins"],
      ]),
      cat(PARKS, "parks", [
        ["Juhu Joggers' Park", "5–7 mins"],
        ["Juhu Creative Park", "15–20 mins"],
        ["Pushpa Narsee Park", "15–20 mins"],
      ]),
    ],
  },

  // ---------------- AVENUE ----------------
  "avenue-by-student-housing": {
    heading: "Location & Nearby Conveniences",
    intro:
      "Located in the JVPD Scheme area of Juhu, Avenue by Student Housing offers convenient access to grocery stores, pharmacies, cafés, healthcare facilities, public transport and recreational spaces.",
    categories: [
      cat(GROCERIES, "groceries", [
        ["Shivraj Super Market", "5–10 mins"],
        ["Regal Super Market", "5–10 mins"],
        ["Sahakari Bhandar, Juhu", "10–15 mins"],
        ["Nature's Basket, Juhu", "10–15 mins"],
      ]),
      cat(PHARMACY, "pharmacy", [
        ["Noble Plus Pharmacy", "5–10 mins"],
        ["Vidya Chemist", "5–10 mins"],
        ["Bharatiya Arogya Nidhi Hospital", "10–15 mins"],
        ["CritiCare Multispeciality Hospital", "10–15 mins"],
      ]),
      cat(CAFES, "cafes", [
        ["Starbucks, JVPD Scheme", "5–10 mins"],
        ["Aromas Café & Bistro", "5–10 mins"],
        ["Cafe Quattro", "5–10 mins"],
        ["Facing East", "10–15 mins"],
        ["Prithvi Café", "15–20 mins"],
      ]),
      cat(TRANSPORT, "metro", [
        ["JVPD Bus Stops", "5–10 mins"],
        ["Juhu Shopping Centre Bus Stop", "5–10 mins"],
        ["Vile Parle Railway Station", "15–20 mins"],
        ["DN Nagar Metro Station", "15–20 mins"],
      ]),
      cat(PARKS, "parks", [
        ["Juhu Society Park", "5–10 mins"],
        ["Kishore Kumar Park", "5–10 mins"],
        ["Pushpa Narsee Park", "10–15 mins"],
        ["Juhu Joggers Park", "15–20 mins"],
      ]),
      cat("Nearby Attractions", "attractions", [
        ["Juhu Beach", "15–20 mins"],
        ["Prithvi Theatre", "15–20 mins"],
        ["Juhu Shopping Centre", "5–10 mins"],
        ["Suncity Mukta A2 Cinema", "10–15 mins"],
      ]),
    ],
  },

  // ---------------- ARCADIA ----------------
  "arcadia-by-student-housing": {
    heading: "Location & Nearby Conveniences",
    intro:
      "Located in Azad Nagar, Andheri West, Arcadia by Student Housing offers convenient access to grocery stores, pharmacies, cafés, restaurants, public transport, parks and shopping destinations.",
    categories: [
      cat(GROCERIES, "groceries", [
        ["Apna Bazar Co-op.", "5 mins"],
        ["Good Luck Food Mall", "5–10 mins"],
        ["Sky Home Mega Mart", "10 mins"],
      ]),
      cat(PHARMACY, "pharmacy", [
        ["Health Guard Medico & Supermarket", "5 mins"],
        ["Apollo Pharmacy, Azad Nagar", "10 mins"],
        ["SBS Multispeciality Hospital", "10 mins"],
        ["Kokilaben Dhirubhai Ambani Hospital", "15–20 mins"],
      ]),
      cat(CAFES, "cafes", [
        ["Nav Chaitanya", "5 mins"],
        ["Kalinga Veg. Restaurant", "5–10 mins"],
        ["Doolally Taproom, Andheri", "10 mins"],
        ["The Little Door", "10–15 mins"],
        ["Glocal Junction", "10–15 mins"],
      ]),
      cat(TRANSPORT, "metro", [
        ["DN Nagar Metro Station", "5–7 mins"],
        ["Azad Nagar Metro Station", "5–10 mins"],
        ["Four Bungalow Bus Stop", "10–15 mins"],
        ["Andheri Railway Station", "20–30 mins"],
      ]),
      cat(PARKS, "parks", [
        ["Gopinath Munde Udyan", "5 mins"],
        ["DN Nagar Park", "10 mins"],
        ["Yusuf Mehar Ali Manoranjan Maidan", "10–15 mins"],
        ["Juhu Creative Park", "15–20 mins"],
      ]),
      cat("Shopping & Entertainment", "attractions", [
        ["Fun Republic Mall", "10–15 mins"],
        ["Citi Mall", "15 mins"],
        ["Infiniti Mall", "15–20 mins"],
        ["Andheri Sports Complex", "10–15 mins"],
      ]),
    ],
  },

  // ---------------- ELITA BOYS ----------------
  "elita-by-student-housing-boys": {
    heading: "Location & Nearby Conveniences",
    intro:
      "Located on Gulmohar Road in Juhu, Elita Boys by Student Housing offers convenient access to everyday essentials, healthcare facilities, cafés, public transport and recreational spaces.",
    categories: [
      cat(GROCERIES, "groceries", [
        ["Shivraj Super Market", "5–10 mins"],
        ["Juhu Supreme Shopping Centre", "5–10 mins"],
        ["Sahakari Bhandar Signature", "10–15 mins"],
      ]),
      cat(PHARMACY, "pharmacy", [
        ["Noble Plus Pharmacy", "10–15 mins"],
        ["Sujay Hospital", "5–10 mins"],
        ["Bharatiya Arogya Nidhi Hospital", "5–10 mins"],
        ["CritiCare Multispeciality Hospital", "5–10 mins"],
      ]),
      cat(CAFES, "cafes", [
        ["Starbucks, Gulmohar Road", "5 mins"],
        ["Cafe Quattro", "5–10 mins"],
        ["Aromas Café & Bistro", "5–10 mins"],
        ["Gen Z Adda", "5–10 mins"],
        ["Prithvi Café", "15–20 mins"],
      ]),
      cat(TRANSPORT, "metro", [
        ["JVPD Bus Station", "5–10 mins"],
        ["Juhu Shopping Centre Bus Stop", "5–10 mins"],
        ["DN Nagar Metro Station", "10–15 mins"],
        ["Azad Nagar Metro Station", "10–15 mins"],
        ["Vile Parle Railway Station", "15–20 mins"],
      ]),
      cat(PARKS, "parks", [
        ["Juhu Creative Park", "5 mins"],
        ["Kaifi Azmi Park", "5–10 mins"],
        ["Kishore Kumar Park", "5–10 mins"],
        ["Juhu Society Park", "10–15 mins"],
        ["Pushpa Narsee Park", "10–15 mins"],
      ]),
      cat("Shopping & Nearby Attractions", "attractions", [
        ["Juhu Supreme Shopping Centre", "5–10 mins"],
        ["Prime Mall", "10–15 mins"],
        ["Juhu Beach", "15–20 mins"],
        ["Prithvi Theatre", "15–20 mins"],
        ["Infiniti Mall", "15–20 mins"],
      ]),
    ],
  },

  // ---------------- ANAND ----------------
  "anand-by-student-housing": {
    heading: "Location & Nearby Conveniences",
    intro:
      "Located on Gandhigram Road in Juhu, Anand by Student Housing offers convenient access to grocery stores, pharmacies, cafés, healthcare facilities, public transport and popular neighbourhood attractions.",
    categories: [
      cat(GROCERIES, "groceries", [
        ["Local Market, Gandhigram Road", "1–5 mins"],
        ["Neelam Stores", "2–5 mins"],
        ["Anant Foodland", "5–10 mins"],
        ["Nature's Basket, Juhu", "10–15 mins"],
      ]),
      cat(PHARMACY, "pharmacy", [
        ["Bafna Medical & General Stores", "5–10 mins"],
        ["Welcome Medical & General Stores", "5–10 mins"],
        ["Noble Chemist", "5–10 mins"],
        ["Bharatiya Arogya Nidhi Hospital", "5–10 mins"],
      ]),
      cat(CAFES, "cafes", [
        ["Dakshinayan", "In the building"],
        ["Javaphile Café", "1–5 mins"],
        ["Anant Stores / nearby food outlets", "5–10 mins"],
        ["Third Wave Coffee, Janki Kutir", "10–15 mins"],
        ["Prithvi Café", "10–15 mins"],
      ]),
      cat(TRANSPORT, "metro", [
        ["Nearby Bus Stops, Gandhigram Road", "2–5 mins"],
        ["DN Nagar Metro Station", "15–20 mins"],
        ["Vile Parle Railway Station", "10 mins by road"],
      ]),
      cat(PARKS, "parks", [
        ["Juhu Beach", "3 mins"],
        ["Juhu Beach Garden", "3–5 mins"],
        ["Juhu Citizens Park", "5–10 mins"],
        ["Pushpa Narsee Park", "10–15 mins"],
      ]),
      cat("Nearby Attractions", "attractions", [
        ["ISKCON Temple, Juhu", "1–5 mins"],
        ["Prithvi Theatre", "10–15 mins"],
        ["Silver Beach", "10–15 mins"],
        ["Juhu Beach", "3 mins"],
      ]),
    ],
  },

  // ---------------- CRESCENZO ----------------
  "crescenzo-by-student-housing": {
    heading: "Location & Nearby Conveniences",
    intro:
      "Located in the JVPD Scheme area of Juhu, Crescenzo by Student Housing offers convenient access to supermarkets, pharmacies, cafés, restaurants, healthcare facilities, public transport and recreational spaces.",
    categories: [
      cat(GROCERIES, "groceries", [
        ["Sahakari Bhandar Signature", "5–10 mins"],
        ["Nehru Nagar Mini Market", "5 mins"],
        ["Laxmi General Store", "5–10 mins"],
        ["Shivraj Super Market", "10–15 mins"],
      ]),
      cat(PHARMACY, "pharmacy", [
        ["Vidya Chemist", "5 mins"],
        ["Noble Plus Pharmacy", "5 mins"],
        ["Rajani Medical Store", "5–10 mins"],
        ["Cooper Hospital", "10–15 mins"],
        ["Nanavati Max Super Speciality Hospital", "15–20 mins"],
      ]),
      cat(CAFES, "cafes", [
        ["Third Wave Coffee", "5–10 mins"],
        ["Bayleaf Café", "5–10 mins"],
        ["Utsav Restaurant", "5–10 mins"],
        ["On Toes", "5–10 mins"],
        ["Facing East", "10–15 mins"],
      ]),
      cat(TRANSPORT, "metro", [
        ["Juhu Bus Station", "5–10 mins"],
        ["Vile Parle Railway Station", "15–20 mins"],
        ["Andheri Metro Station", "20–25 mins"],
      ]),
      cat(PARKS, "parks", [
        ["Pushpa Narsee Park", "5–10 mins"],
        ["Juhu Society Park", "10–15 mins"],
        ["Kishore Kumar Park", "10–15 mins"],
        ["Juhu Joggers Park", "15–20 mins"],
      ]),
      cat("Nearby Attractions", "attractions", [
        ["Prithvi Theatre", "10–15 mins"],
        ["Juhu Beach", "15–20 mins"],
        ["Shoppers Stop, Juhu", "15–20 mins"],
        ["PVR Juhu", "15–20 mins"],
      ]),
    ],
  },

  // ---------------- GANGA NIWAS ----------------
  "ganga-niwas-by-student-housing": {
    heading: "Location & Nearby Conveniences",
    intro:
      "Ganga Niwas is located on Vaikunthlal Mehta Road in Nehru Nagar, Juhu, Vile Parle West, next to SBI Bank and opposite NMIMS. Its location offers convenient access to grocery stores, pharmacies, cafés, restaurants, healthcare facilities, public transport, parks and shopping destinations.",
    categories: [
      cat(GROCERIES, "groceries", [
        ["Nehru Nagar Mini Market", "2–5 mins"],
        ["Laxmi General Store", "2–5 mins"],
        ["VMR Stores", "2–5 mins"],
        ["HAP Daily", "2–5 mins"],
        ["Sahakari Bhandar Signature", "5–10 mins"],
        ["Shivraj Super Market", "10–15 mins"],
      ]),
      cat(PHARMACY, "pharmacy", [
        ["Rajani Medical Store", "2–5 mins"],
        ["Get Well Medical", "2–5 mins"],
        ["Noble Plus Pharmacy", "5–10 mins"],
        ["Vidya Chemist", "5–10 mins"],
        ["Nanavati Max Super Speciality Hospital", "10–15 mins"],
        ["Cooper Hospital", "10–15 mins"],
      ]),
      cat(CAFES, "cafes", [
        ["On Toes Restaurant", "2–5 mins"],
        ["The Gated Community", "5–10 mins"],
        ["Bayleaf Café", "5–10 mins"],
        ["Third Wave Coffee", "5–10 mins"],
        ["Ananda Café", "5–10 mins"],
        ["Starbucks, Juhu", "5–10 mins"],
        ["Prithvi Café", "10–15 mins"],
      ]),
      cat(TRANSPORT, "metro", [
        ["Bus Stops on Vaikunthlal Mehta Road", "2–5 mins"],
        ["J.V.P.D. Bus Station", "5–10 mins"],
        ["Vile Parle Railway Station", "15–20 mins"],
        ["Azad Nagar Metro Station", "15–20 mins"],
        ["Andheri Railway Station", "20–25 mins"],
        ["Andheri Metro Station", "20–25 mins"],
      ]),
      cat(PARKS, "parks", [
        ["Pushpa Narsee Park", "5–10 mins"],
        ["Juhu Joggers Park", "5–10 mins"],
        ["Kaifi Azmi Park", "10–15 mins"],
        ["Kishore Kumar Park", "10–15 mins"],
        ["Juhu Creative Park", "15–20 mins"],
      ]),
      cat("Nearby Attractions & Shopping", "attractions", [
        ["Juhu Supreme Shopping Centre", "5–10 mins"],
        ["Prithvi Theatre", "10–15 mins"],
        ["Juhu Beach", "15–20 mins"],
        ["Prime Mall", "15–20 mins"],
        ["Shoppers Stop, Juhu", "15–20 mins"],
      ]),
    ],
  },

  // ---------------- BHARAT ----------------
  "bharat-by-student-housing": {
    heading: "Location & Nearby Conveniences",
    intro:
      "Bharat by Student Housing is located in Irla, Vile Parle West, Mumbai, a well-connected neighbourhood with convenient access to grocery stores, pharmacies, cafés, restaurants, shopping destinations, parks and public transport. Students can find everyday essentials and dining options within the surrounding locality, while major transport connections make commuting across Mumbai convenient.",
    categories: [
      cat(GROCERIES, "groceries", [
        ["Haria Provision Stores", "5–10 mins"],
        ["Azad Super Market", "5–10 mins"],
        ["Alfa Market, Irla", "5–10 mins"],
        ["Ramji Fruits Traders", "5–10 mins"],
        ["Trendy Taste", "5–10 mins"],
      ]),
      cat(PHARMACY, "pharmacy", [
        ["New Empire Chemists", "5–10 mins"],
        ["Fairdeal Chemist", "5–10 mins"],
        ["Famous Chemist", "5–10 mins"],
        ["Superdoc Medical", "5–10 mins"],
        ["KLS Memorial Hospital", "10–15 mins"],
        ["Cooper Hospital", "10–15 mins"],
      ]),
      cat(CAFES, "cafes", [
        ["Pappilon Fast Food Corner", "5–10 mins"],
        ["HasTea Irani Café", "5–10 mins"],
        ["Blue Tokai Coffee Roasters", "5–10 mins"],
        ["McDonald's, Irla", "5–10 mins"],
        ["Harish Lunch Home", "10–15 mins"],
        ["The Belgian Waffle Co.", "10–15 mins"],
      ]),
      cat(TRANSPORT, "metro", [
        ["Local Bus Stops around Irla & S.V. Road", "5–10 mins"],
        ["Vile Parle Railway Station", "10–15 mins"],
        ["Andheri Railway Station", "10–15 mins"],
        ["Andheri Metro Station", "10–15 mins"],
        ["Azad Nagar Metro Station", "15–20 mins"],
      ]),
      cat(PARKS, "parks", [
        ["Gopinath Munde Playground", "5–10 mins"],
        ["Bhagat Singh Garden", "5–10 mins"],
        ["Ishwarlal Park", "10–15 mins"],
        ["Sai Nagar Udyan", "10–15 mins"],
        ["Juhu Creative Park", "15–20 mins"],
      ]),
      cat("Nearby Attractions & Shopping", "attractions", [
        ["Prime Mall", "5–10 mins"],
        ["Alfa Market, Irla", "5–10 mins"],
        ["Irla Shopping Market", "5–10 mins"],
        ["Suncity Mukta Cinema", "10–15 mins"],
        ["Juhu Beach", "20–25 mins"],
      ]),
    ],
  },

  // ---------------- SHRADHA SUMAN ----------------
  "shradha-suman-by-student-housing": {
    heading: "Location & Nearby Conveniences",
    intro:
      "Shradha Suman by Student Housing is located on N.S. Road No. 6 in the JVPD Scheme, Juhu, Vile Parle West, Mumbai. The property is surrounded by residential neighbourhoods, local markets, grocery stores, pharmacies, cafés, restaurants and recreational spaces, offering students convenient access to everyday essentials and lifestyle amenities.",
    categories: [
      cat(GROCERIES, "groceries", [
        ["Priya Super Stores", "5–10 mins"],
        ["BMC Market, JVPD Scheme", "5–10 mins"],
        ["Shivraj Super Market", "10–15 mins"],
        ["Khimasia General Stores", "10–15 mins"],
      ]),
      cat(PHARMACY, "pharmacy", [
        ["Noble Plus Pharmacy, JVPD Scheme", "5–10 mins"],
        ["Good Health Medical", "10–15 mins"],
        ["Arogya Nidhi Hospital", "10–15 mins"],
        ["Cooper Hospital", "10–15 mins"],
      ]),
      cat(CAFES, "cafes", [
        ["Café Quattro", "5–10 mins"],
        ["Gen Z Adda", "5–10 mins"],
        ["Facing East", "10–15 mins"],
        ["Anand Stall", "10–15 mins"],
        ["Third Wave Coffee, Juhu", "15–20 mins"],
      ]),
      cat(TRANSPORT, "metro", [
        ["Nearby JVPD Scheme Bus Stops", "5 mins"],
        ["J.V.P.D. Bus Station", "10 mins"],
        ["Vile Parle Railway Station", "15–20 mins"],
        ["Azad Nagar Metro Station", "15–20 mins"],
        ["Andheri Railway Station", "20–25 mins"],
      ]),
      cat(PARKS, "parks", [
        ["Juhu Society Park", "10–15 mins"],
        ["Kishore Kumar Park", "10–15 mins"],
        ["Juhu Joggers Park", "15–20 mins"],
        ["Pushpa Narsee Park", "15–20 mins"],
      ]),
      cat("Nearby Attractions & Shopping", "attractions", [
        ["Juhu Supreme Shopping Centre", "10–15 mins"],
        ["JVPD Grounds", "10–15 mins"],
        ["Prithvi Theatre", "15–20 mins"],
        ["PVR Juhu", "15–20 mins"],
        ["Juhu Beach", "20–25 mins"],
      ]),
    ],
  },

  // ---------------- MOTI MAHAL ----------------
  "moti-mahal-by-student-housing": {
    heading: "Location & Nearby Conveniences",
    intro:
      "Moti Mahal by Student Housing is located on N.S. Road No. 2 in JVPD Scheme, Juhu, Vile Parle West, Mumbai, behind NMIMS. Situated in a well-established residential neighbourhood, the property offers access to grocery stores, pharmacies, cafés, restaurants, public transport and recreational spaces, providing students with convenient access to everyday essentials.",
    categories: [
      cat(GROCERIES, "groceries", [
        ["Local Grocery & Provision Stores, JVPD", "5–10 mins"],
        ["Priya Super Stores, BMC Market", "10–15 mins"],
        ["Shivraj Super Market", "10–15 mins"],
        ["Shivam Super Mart", "10–15 mins"],
        ["Roman General Stores", "10–15 mins"],
      ]),
      cat(PHARMACY, "pharmacy", [
        ["Good Health Medical", "10–15 mins"],
        ["Bafna Medical & General Stores", "10–15 mins"],
        ["Welcome Medical & General Stores", "10–15 mins"],
        ["Bharatiya Arogya Nidhi Hospital", "10–15 mins"],
        ["Dr. R. N. Cooper Hospital", "15–20 mins"],
      ]),
      cat(CAFES, "cafes", [
        ["Facing East", "5–10 mins"],
        ["Love and Latte", "5–10 mins"],
        ["Punjab Da Chulah", "5–10 mins"],
        ["Goa Bhavan", "5–10 mins"],
        ["Sri Annapoorna Café", "5–10 mins"],
        ["Dakshinayan", "10–15 mins"],
      ]),
      cat(TRANSPORT, "metro", [
        ["Nearby JVPD Scheme Bus Stops", "5 mins"],
        ["JVPD Bus Station", "5–10 mins"],
        ["Juhu Bus Station", "10–15 mins"],
        ["Vile Parle Railway Station", "15–20 mins"],
        ["Azad Nagar Metro Station", "15–20 mins"],
      ]),
      cat(PARKS, "parks", [
        ["Pushpa Narsee Park", "10–15 mins"],
        ["Juhu Society Park", "10–15 mins"],
        ["Kishore Kumar Park", "10–15 mins"],
        ["Juhu Joggers Park", "15–20 mins"],
        ["Juhu Beach Garden", "15–20 mins"],
      ]),
      cat("Nearby Attractions & Shopping", "attractions", [
        ["Juhu Supreme Shopping Centre", "10–15 mins"],
        ["Prithvi Theatre", "10–15 mins"],
        ["Juhu Beach", "15–20 mins"],
        ["Shoppers Stop, Juhu", "15–20 mins"],
        ["PVR Juhu", "15–20 mins"],
      ]),
    ],
  },

};


// Elita Girls shares the Elita Boys location (Gulmohar Road, Juhu)
nearbyConveniencesData["elita-by-student-housing-girls"] = {
  ...nearbyConveniencesData["elita-by-student-housing-boys"],
  intro:
    "Located on Gulmohar Road in Juhu, Elita Girls by Student Housing offers convenient access to everyday essentials, healthcare facilities, cafés, public transport and recreational spaces.",
};

export default nearbyConveniencesData;