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
const TRANSPORT = "Metro / Railway Station / Airport Connectivity";
const PARKS = "Parks & Recreation";
const ATTRACTIONS = "Nearby Attractions & Shopping";

const nearbyConveniencesData = {
  // ---------------- ASTON ----------------
  "aston-by-student-housing": {
    heading: "Location & Nearby Conveniences",
    intro:
      "Located in Cuffe Parade, South Mumbai, Aston offers convenient access to grocery stores, pharmacies, cafés, public transport and nearby outdoor spaces.",
    categories: [
      cat(GROCERIES, "groceries", [
        ["Nature's Basket, World Trade Centre", "10 mins walk"],
      ]),
      cat(PHARMACY, "pharmacy", [
        ["Phalke Chemist", "13 mins walk"],
        ["Noble Plus, Maker Arcade", "13 mins walk"],
      ]),
      cat(CAFES, "cafes", [
        ["Third Wave Coffee, Star Mansion", "9 mins walk"],
        ["Flamboyanté, World Trade Centre", "8 mins walk"],
        ["Trattoria, President Hotel", "6 mins walk"],
      ]),
      cat(TRANSPORT, "metro", [
        ["Cuffe Parade Metro Station", "2 mins walk"],
        ["Churchgate Railway Station", "15–25 mins by road"],
        ["Chhatrapati Shivaji Maharaj Terminus (CSMT)", "4 km / 15–25 mins by road"],
      ]),
      cat(PARKS, "parks", [
        ["Colaba Woods Garden", "4 mins walk"],
        ["Cuffe Parade Park", "14 mins walk"],
        ["Sagar Upvan Garden", "10 mins walk"],
      ]),
      cat(ATTRACTIONS, "attractions", [
        ["Colaba Causeway / Colaba Market", "7–16 mins by road"],
        ["Gateway of India", "10–25 mins by road"],
        ["Chhatrapati Shivaji Maharaj Vastu Sangrahalaya", "8–20 mins by road"],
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
        ["Sahakari Bhandar Signature", "10 mins walk"],
        ["Nature's Basket, Spenta Boulevard", "20–25 mins away"],
      ]),
      cat(PHARMACY, "pharmacy", [
        ["Vidya Chemist", "17–19 mins walk"],
        ["Noble Plus, Juhu", "20–24 mins walk"],
        ["Dr. R. N. Cooper Municipal General Hospital", "4–5 mins by road"],
        ["Nanavati Max Super Speciality Hospital", "6–12 mins by road"],
      ]),
      cat(CAFES, "cafes", [
        ["Starbucks", "In the building"],
        ["Theobroma", "In the building"],
      ]),
      cat(TRANSPORT, "metro", [
        ["DN Nagar Metro Station", "11–24 mins by road"],
        ["Vile Parle Railway Station", "6–13 mins by road"],
        ["Chhatrapati Shivaji Maharaj International Airport, Terminal 1", "14–28 mins by road"],
        ["Chhatrapati Shivaji Maharaj International Airport, Terminal 2", "16–36 mins by road"],
      ]),
      cat(PARKS, "parks", [
        ["Juhu Joggers' Park", "6 mins walk"],
        ["Pushpa Narsee Park", "12–16 mins walk"],
        ["Juhu Creative Park", "5–11 mins by road"],
      ]),
      cat(ATTRACTIONS, "attractions", [
        ["Juhu Beach", "5–10 mins by road"],
        ["ISKCON Temple, Juhu", "7–15 mins by road"],
        ["Prithvi Theatre", "6–13 mins by road"],
        ["Shoppers Stop, Dynamix Mall", "6–13 mins by road"],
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
        ["Sahakari Bhandar Signature", "15–17 mins away"],
        ["Nature's Basket, Spenta Boulevard", "19–22 mins away"],
      ]),
      cat(PHARMACY, "pharmacy", [
        ["Vidya Chemist", "7 mins walk"],
        ["Noble Plus Pharmacy", "13 mins walk"],
        ["Bharatiya Arogya Nidhi Hospital", "3–7 mins by road"],
        ["CritiCare Asia Multispeciality Hospital", "5–12 mins by road"],
      ]),
      cat(CAFES, "cafes", [
        ["Facing East", "9–10 mins walk"],
        ["Prithvi Café", "14–15 mins walk"],
        ["Aromas Café & Bistro", "19 mins away"],
        ["Starbucks, Gulmohar Road", "19–20 mins walk"],
      ]),
      cat(TRANSPORT, "metro", [
        ["Vile Parle Railway Station", "7–16 mins by road"],
        ["DN Nagar Metro Station", "9–20 mins by road"],
        ["Chhatrapati Shivaji Maharaj International Airport, Terminal 1", "16–31 mins by road"],
        ["Chhatrapati Shivaji Maharaj International Airport, Terminal 2", "18–38 mins by road"],
      ]),
      cat(PARKS, "parks", [
        ["Pushpa Narsee Park", "6 mins walk"],
        ["Juhu Society Park", "7–8 mins walk"],
        ["Juhu Joggers Park", "8–9 mins walk"],
        ["Kishore Kumar Park", "10–13 mins walk"],
      ]),
      cat(ATTRACTIONS, "attractions", [
        ["Juhu Beach", "2–6 mins by road"],
        ["Prithvi Theatre", "14–15 mins walk"],
        ["Juhu Shopping Centre", "17–18 mins walk"],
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
        ["Star Bazaar", "9 mins walk"],
        ["Apna Bazar Co-op.", "5–10 mins walk"],
      ]),
      cat(PHARMACY, "pharmacy", [
        ["Health Guard Medico & Supermarket", "5–10 mins walk"],
        ["Apollo Pharmacy, Azad Nagar", "10–15 mins walk"],
        ["SBS Multi-Speciality Hospital", "10–15 mins walk"],
        ["Kokilaben Dhirubhai Ambani Hospital", "5–10 mins by road"],
      ]),
      cat(CAFES, "cafes", [
        ["Nav Chaitanya", "5–10 mins walk"],
        ["Kalinga Veg. Restaurant", "10–15 mins walk"],
        ["Doolally Taproom, Andheri", "10–15 mins walk"],
        ["The Little Door", "12–15 mins walk"],
        ["Glocal Junction", "10–15 mins walk"],
      ]),
      cat(TRANSPORT, "metro", [
        ["DN Nagar Metro Station", "6 mins walk"],
        ["Azad Nagar Metro Station", "11 mins walk"],
        ["Andheri Railway Station", "20 mins away"],
        ["Chhatrapati Shivaji Maharaj International Airport", "25–30 mins by road"],
      ]),
      cat(PARKS, "parks", [
        ["Gopinath Munde Udyan", "5–10 mins walk"],
        ["DN Nagar Park", "10–15 mins walk"],
        ["Yusuf Mehar Ali Manoranjan Maidan", "15–20 mins away"],
        ["Andheri Sports Complex", "8 mins walk"],
        ["Juhu Creative Park", "20–25 mins away"],
      ]),
      cat(ATTRACTIONS, "attractions", [
        ["Fun Republic Mall", "5–10 mins by road"],
        ["Citi Mall", "10–15 mins by road"],
        ["Infiniti Mall", "8 mins by road"],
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
        ["Sahakari Bhandar Signature, Juhu", "10–15 mins by road"],
      ]),
      cat(PHARMACY, "pharmacy", [
        ["Noble Plus Pharmacy, Juhu", "10–15 mins by road"],
        ["Sujay Hospital", "10–15 mins by road"],
        ["Bharatiya Arogya Nidhi Hospital", "10–15 mins by road"],
        ["CritiCare Asia Multispeciality Hospital", "5–10 mins by road"],
      ]),
      cat(CAFES, "cafes", [
        ["Starbucks, Gulmohar Road", "5–10 mins walk"],
        ["Cafe Quattro", "5–10 mins walk"],
        ["Aromas Café & Bistro", "5–10 mins walk"],
        ["Gen Z Adda", "5–10 mins walk"],
        ["Prithvi Café", "10–15 mins by road"],
      ]),
      cat(TRANSPORT, "metro", [
        ["Sahar Road Metro Station", "15–20 mins walk"],
        ["Vile Parle Railway Station", "10–15 mins by road"],
        ["Chhatrapati Shivaji Maharaj International Airport", "15–20 mins by road"],
      ]),
      cat(PARKS, "parks", [
        ["Juhu Creative Park", "5–10 mins walk"],
        ["Kaifi Azmi Park", "5–10 mins by road"],
        ["Kishore Kumar Park", "5–10 mins by road"],
        ["Juhu Society Park", "10–15 mins by road"],
        ["Pushpa Narsee Park", "10–15 mins by road"],
      ]),
      cat(ATTRACTIONS, "attractions", [
        ["Juhu Supreme Shopping Centre", "5–10 mins by road"],
        ["Prime Mall", "5–10 mins by road"],
        ["Juhu Beach", "10–15 mins by road"],
        ["Prithvi Theatre", "10–15 mins by road"],
        ["Infiniti Mall", "15–20 mins by road"],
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
        ["Nature's Basket, Spenta Boulevard", "10–15 mins walk"],
      ]),
      cat(PHARMACY, "pharmacy", [
        ["Noble Plus Pharmacy, Jukarwadi", "5–10 mins walk"],
        ["Bharatiya Arogya Nidhi Hospital, JVPD Scheme", "5–10 mins by road"],
      ]),
      cat(CAFES, "cafes", [
        ["Dakshinayan", "Below the property"],
        ["Third Wave Coffee, Janki Kutir", "10–15 mins by road"],
        ["Prithvi Café, Janki Kutir", "10–15 mins by road"],
      ]),
      cat(TRANSPORT, "metro", [
        ["DN Nagar Metro Station", "15–20 mins by road"],
        ["Vile Parle Railway Station", "10 mins by road"],
      ]),
      cat(PARKS, "parks", [
        ["Juhu Beach", "3 mins walk"],
        ["Juhu Beach Garden, Gandhigram Road", "3–5 mins walk"],
        ["Juhu Citizens Park", "5–10 mins by road"],
        ["Pushpa Narsee Park", "10–15 mins by road"],
      ]),
      cat(ATTRACTIONS, "attractions", [
        ["ISKCON Temple, Juhu", "1–5 mins walk"],
        ["Prithvi Theatre, Janki Kutir", "10–15 mins by road"],
        ["Silver Beach, Juhu", "10–15 mins by road"],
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
        ["Sahakari Bhandar Signature, New Bombay Shopping Centre", "2–5 mins walk"],
      ]),
      cat(PHARMACY, "pharmacy", [
        ["Vidya Chemist, Juhu Road", "5–10 mins walk"],
        ["Noble Plus Pharmacy, Palm Spring, Jukarwadi", "5–10 mins walk"],
        ["Dr. R. N. Cooper Municipal General Hospital", "5–10 mins by road"],
        ["Nanavati Max Super Speciality Hospital", "10–15 mins by road"],
      ]),
      cat(CAFES, "cafes", [
        ["On Toes, Mithila Shopping Centre", "2–5 mins walk"],
        ["Utsav Restaurant, V.M. Road", "2–5 mins walk"],
        ["Third Wave Coffee, Janki Kutir", "10–15 mins walk"],
        ["Bayleaf Café, Juhu Church Road", "10–15 mins walk"],
        ["Facing East, JVPD Scheme", "10–15 mins by road"],
      ]),
      cat(TRANSPORT, "metro", [
        ["Vile Parle Railway Station", "15–20 mins by road"],
        ["Andheri Metro Station", "15–20 mins by road"],
        ["Chhatrapati Shivaji Maharaj International Airport", "25–35 mins by road"],
      ]),
      cat(PARKS, "parks", [
        ["Pushpa Narsee Park", "5–10 mins walk"],
        ["Juhu Society Park", "10–15 mins walk"],
        ["Kishore Kumar Park", "10–15 mins by road"],
        ["Juhu Joggers Park", "15–20 mins by road"],
      ]),
      cat(ATTRACTIONS, "attractions", [
        ["Prithvi Theatre", "10–15 mins walk"],
        ["Juhu Beach", "15–20 mins by road"],
        ["Shoppers Stop, Dynamix Mall", "10–15 mins by road"],
        ["PVR Lido Cinema", "15–20 mins by road"],
      ]),
    ],
  },

  // ---------------- GANGA NIWAS ----------------
  "ganga-niwas-by-student-housing": {
    heading: "Location & Nearby Conveniences",
    intro:
      "Located on Vaikunthlal Mehta Road in Nehru Nagar, Juhu, opposite NMIMS, Ganga Niwas by Student Housing offers convenient access to supermarkets, pharmacies, cafés, healthcare facilities, public transport and recreational spaces.",
    categories: [
      cat(GROCERIES, "groceries", [
        ["Sahakari Bhandar Signature, New Bombay Shopping Centre", "5–10 mins walk"],
        ["Nature's Basket, Spenta Boulevard", "10–15 mins by road"],
      ]),
      cat(PHARMACY, "pharmacy", [
        ["Get Well Medical, Vaikunthlal Mehta Road", "5–10 mins walk"],
        ["Noble Plus Pharmacy, Juhu", "5–10 mins by road"],
        ["Dr. R. N. Cooper Municipal General Hospital", "10–15 mins by road"],
        ["Nanavati Max Super Speciality Hospital", "10–15 mins by road"],
      ]),
      cat(CAFES, "cafes", [
        ["Starbucks, Advent Neel, Juhu", "10–15 mins walk"],
        ["Ananda Café, Janki Kutir", "10–15 mins by road"],
        ["Bayleaf Café, Janki Kutir", "10–15 mins by road"],
        ["Third Wave Coffee, Janki Kutir", "10–15 mins by road"],
        ["Prithvi Café, Janki Kutir", "10–15 mins by road"],
      ]),
      cat(TRANSPORT, "metro", [
        ["Vile Parle Railway Station", "7–10 mins by road"],
        ["Andheri Railway Station", "15–20 mins by road"],
        ["Azad Nagar Metro Station", "15–20 mins by road"],
        ["Andheri Metro Station", "20–25 mins by road"],
        ["Chhatrapati Shivaji Maharaj International Airport", "20–30 mins by road"],
      ]),
      cat(PARKS, "parks", [
        ["Pushpa Narsee Park", "5–10 mins walk"],
        ["Juhu Society Park", "5–10 mins by road"],
        ["Kishore Kumar Park", "5–10 mins by road"],
        ["Juhu Joggers Park", "10–15 mins by road"],
      ]),
      cat(ATTRACTIONS, "attractions", [
        ["Juhu Supreme Shopping Centre", "5–10 mins by road"],
        ["Prime Mall, Irla", "10–15 mins by road"],
        ["Prithvi Theatre", "10–15 mins by road"],
        ["Juhu Beach", "10–15 mins by road"],
        ["Shoppers Stop, Dynamix Mall", "10–15 mins by road"],
      ]),
    ],
  },

  // ---------------- BHARAT ----------------
  "bharat-by-student-housing": {
    heading: "Location & Nearby Conveniences",
    intro:
      "Bharat by Student Housing is located in Irla, Vile Parle West, Mumbai, a well-connected neighbourhood with access to grocery stores, pharmacies, cafés, restaurants, shopping destinations, parks and public transport. Students can find everyday essentials within the surrounding locality, while nearby railway and metro connections provide access to other parts of Mumbai.",
    categories: [
      cat(GROCERIES, "groceries", [
        ["Azad Super Market", "5–10 mins walk"],
        ["Alfa Stores, Irla", "8–12 mins walk"],
      ]),
      cat(PHARMACY, "pharmacy", [
        ["New Empire Chemists", "5–10 mins walk"],
        ["Famous Chemist", "8–12 mins walk"],
        ["KLS Memorial Hospital", "5–8 mins walk"],
        ["Advanced Multispeciality Hospital", "8–12 mins walk"],
        ["Nanavati Max Super Speciality Hospital", "15–20 mins by road"],
      ]),
      cat(CAFES, "cafes", [
        ["HasTea Irani Café", "5–10 mins walk"],
        ["Harish Lunch Home", "5–10 mins walk"],
        ["McDonald's, Irla", "10–15 mins walk"],
      ]),
      cat(TRANSPORT, "metro", [
        ["Vile Parle Railway Station", "10–15 mins walk"],
        ["Andheri Railway Station", "10–15 mins by road"],
        ["Andheri Metro Station", "10–15 mins by road"],
      ]),
      cat(PARKS, "parks", [
        ["Bhagat Singh Garden", "5–10 mins walk"],
        ["Gopinath Munde Playground", "12–15 mins walk"],
        ["Juhu Creative Park", "15–20 mins walk"],
        ["Sai Nagar Udyan", "15–20 mins walk"],
      ]),
      cat(ATTRACTIONS, "attractions", [
        ["Prime Mall", "5–10 mins walk"],
        ["Alfa Stores, Irla", "8–12 mins walk"],
        ["Irla Shopping Market", "5–10 mins walk"],
        ["Juhu Beach", "15–20 mins by road"],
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
        ["Priya Super Stores, BMC Market", "2–5 mins walk"],
        ["Sahakari Bhandar Signature", "10–15 mins walk"],
      ]),
      cat(PHARMACY, "pharmacy", [
        ["Good Health Medical", "5–10 mins by road"],
        ["Welcome Medical", "5–10 mins by road"],
        ["Noble Plus Pharmacy", "10–15 mins by road"],
        ["Sujay Hospital", "5–10 mins by road"],
        ["Cooper Hospital", "5–10 mins by road"],
      ]),
      cat(CAFES, "cafes", [
        ["Café Quattro", "5–10 mins walk"],
        ["Gen Z Adda", "5–10 mins walk"],
        ["Facing East", "5–10 mins walk"],
        ["Anand Stall", "10–15 mins walk"],
        ["Third Wave Coffee, Juhu", "10–15 mins by road"],
      ]),
      cat(TRANSPORT, "metro", [
        ["Vile Parle Railway Station", "10–15 mins by road"],
        ["Andheri Railway Station", "10–15 mins by road"],
        ["DN Nagar Metro Station", "5–10 mins by road"],
        ["Azad Nagar Metro Station", "5–10 mins by road"],
        ["Chhatrapati Shivaji Maharaj International Airport", "20–30 mins by road"],
      ]),
      cat(PARKS, "parks", [
        ["Juhu Society Park", "5–10 mins walk"],
        ["Kishore Kumar Park", "5–10 mins walk"],
        ["Juhu Joggers Park", "10–15 mins walk"],
        ["Pushpa Narsee Park", "10–15 mins by road"],
      ]),
      cat(ATTRACTIONS, "attractions", [
        ["Juhu Supreme Shopping Centre", "5–10 mins walk"],
        ["JVPD Grounds", "5–10 mins by road"],
        ["Prithvi Theatre", "10–15 mins by road"],
        ["Juhu Beach", "10–15 mins by road"],
        ["PVR Juhu", "10–15 mins by road"],
      ]),
    ],
  },

  // ---------------- MOTI MAHAL ----------------
  "moti-mahal-by-student-housing": {
    heading: "Location & Nearby Conveniences",
    intro:
      "Moti Mahal by Student Housing is located on N.S. Road No. 2 in JVPD Scheme, Juhu, Vile Parle West, Mumbai, behind NMIMS.",
    categories: [
      cat(GROCERIES, "groceries", [
        ["Sahakari Bhandar Signature, Juhu", "5–10 mins by road"],
        ["Nature's Basket, Juhu", "10–15 mins by road"],
      ]),
      cat(PHARMACY, "pharmacy", [
        ["Noble Plus Pharmacy, Juhu", "5–10 mins by road"],
        ["Sona Chemist and Super Store, Juhu", "10–15 mins by road"],
        ["Bharatiya Arogya Nidhi Hospital", "5–10 mins by road"],
        ["Nanavati Max Super Speciality Hospital", "10–15 mins by road"],
        ["Dr. R. N. Cooper Hospital", "10–15 mins by road"],
      ]),
      cat(CAFES, "cafes", [
        ["Facing East", "5–10 mins by road"],
        ["Fable Café", "5–10 mins by road"],
        ["Prithvi Café", "10–15 mins by road"],
      ]),
      cat(TRANSPORT, "metro", [
        ["Vile Parle Railway Station", "10–15 mins by road"],
        ["D.N. Nagar Metro Station", "15–20 mins by road"],
        ["Chhatrapati Shivaji Maharaj International Airport", "20–30 mins by road"],
      ]),
      cat(PARKS, "parks", [
        ["Pushpa Narsee Park", "5–10 mins by road"],
        ["Kishore Kumar Park", "10–15 mins by road"],
      ]),
      cat(ATTRACTIONS, "attractions", [
        ["Juhu Supreme Shopping Centre", "5–10 mins by road"],
        ["Prithvi Theatre", "10–15 mins by road"],
        ["Juhu Beach", "10–15 mins by road"],
        ["Shoppers Stop, Dynamix Mall, Juhu", "10–15 mins by road"],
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