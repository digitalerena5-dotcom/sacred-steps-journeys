// Package data sourced from the live Full Umrah Package inventory.
export type UmrahPackage = {
  id: string;
  title: string;
  code: string;
  groupCode: string;
  airline: string;
  route: string;
  from: string;
  departDate: string;
  returnDate: string | null;
  nights: number;
  makkah: { name: string; nights: number; distance: string };
  madinah: { name: string; nights: number; distance: string };
  prices: { sharing: number | null; quad: number | null; triple: number | null; double: number | null; infant: number | null };
  seatsLeft: number | null;
  status: string;
  ziyarat: string[];
};

export const packages: UmrahPackage[] = [
  {
    "id": "UP-101224",
    "title": "PKG 980 | PA-AIRBLUE | 13SEP-02OCT | KHI-JED-KHI",
    "code": "UP-101224",
    "groupCode": "UG-100789",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-13",
    "returnDate": "02 Oct 2026",
    "nights": 20,
    "makkah": {
      "name": "HOTEL NUMBER ONE 3",
      "nights": 12,
      "distance": "SHUTTLE SERVICE IBRAHIM KHALIL ROAD"
    },
    "madinah": {
      "name": "RETAJ AL MADINA OR SIMILAR",
      "nights": 8,
      "distance": "1200 METER SHUTTLE AWALI SIDE"
    },
    "prices": {
      "sharing": 209599,
      "quad": 212999,
      "triple": 218599,
      "double": 229899,
      "infant": 78000
    },
    "seatsLeft": 2,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101226",
    "title": "PKG 1287 | PA | 14SEP-03OCT | KHI-JED-KHI",
    "code": "UP-101226",
    "groupCode": "UG-100790",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-14",
    "returnDate": "03 Oct 2026",
    "nights": 19,
    "makkah": {
      "name": "HOTEL NUMBER ONE 3",
      "nights": 11,
      "distance": "SHUTTLE SERVICE IBRAHIM KHALIL ROAD"
    },
    "madinah": {
      "name": "RETAJ AL MADINA OR SIMILAR",
      "nights": 8,
      "distance": "1200 METER SHUTTLE AWALI SIDE"
    },
    "prices": {
      "sharing": 209599,
      "quad": 212999,
      "triple": 218599,
      "double": 229899,
      "infant": 78000
    },
    "seatsLeft": 11,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101057",
    "title": "PKG 1307 | FLY-JINNAH | 27SEP-17OCT | KHI-JED-KHI",
    "code": "UP-101057",
    "groupCode": "UG-100678",
    "airline": "Fly Jinnah",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-27",
    "returnDate": "17 Oct 2026",
    "nights": 20,
    "makkah": {
      "name": "HOTEL NUMBER ONE 3",
      "nights": 12,
      "distance": "SHUTTLE SERVICE IBRAHIM KHALIL ROAD"
    },
    "madinah": {
      "name": "RETAJ AL MADINA OR SIMILAR",
      "nights": 8,
      "distance": "1200 METER SHUTTLE AWALI SIDE"
    },
    "prices": {
      "sharing": 209599,
      "quad": 212999,
      "triple": 218599,
      "double": 229899,
      "infant": 78000
    },
    "seatsLeft": 18,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101103",
    "title": "PKG 1318 | PIA | 24SEP-13OCT | KHI-JED-KHI",
    "code": "UP-101103",
    "groupCode": "UG-100712",
    "airline": "Pakistan International Airlines",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-24",
    "returnDate": "13 Oct 2026",
    "nights": 19,
    "makkah": {
      "name": "HOTEL NUMBER ONE 3",
      "nights": 11,
      "distance": "SHUTTLE SERVICE IBRAHIM KHALIL ROAD"
    },
    "madinah": {
      "name": "RETAJ AL MADINA OR SIMILAR",
      "nights": 8,
      "distance": "1200 METER SHUTTLE AWALI SIDE"
    },
    "prices": {
      "sharing": 211599,
      "quad": 214999,
      "triple": 220599,
      "double": 231899,
      "infant": 78000
    },
    "seatsLeft": 30,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101040",
    "title": "PKG 1289 | FLY JINNAH | 15SEP-04OCT | KHI-JED-KHI",
    "code": "UP-101040",
    "groupCode": "UG-100666",
    "airline": "Fly Jinnah",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-15",
    "returnDate": "04 Oct 2026",
    "nights": 19,
    "makkah": {
      "name": "HOTEL NUMBER ONE 3",
      "nights": 11,
      "distance": "SHUTTLE SERVICE IBRAHIM KHALIL ROAD"
    },
    "madinah": {
      "name": "SHAZA HIJRA OR SIMILAR",
      "nights": 8,
      "distance": "850 METER SHAHRAH SALAM SIDE"
    },
    "prices": {
      "sharing": 215999,
      "quad": 219999,
      "triple": 226599,
      "double": 239999,
      "infant": 78000
    },
    "seatsLeft": 13,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101104",
    "title": "PKG 1319 | PIA | 19SEP-08OCT | KHI-JED-KHI",
    "code": "UP-101104",
    "groupCode": "UG-100713",
    "airline": "Pakistan International Airlines",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-19",
    "returnDate": "08 Oct 2026",
    "nights": 19,
    "makkah": {
      "name": "HOTEL NUMBER ONE 3",
      "nights": 11,
      "distance": "SHUTTLE SERVICE IBRAHIM KHALIL ROAD"
    },
    "madinah": {
      "name": "SHAZA HIJRA OR SIMILAR",
      "nights": 8,
      "distance": "850 METER SHAHRAH SALAM SIDE"
    },
    "prices": {
      "sharing": 217999,
      "quad": 221999,
      "triple": 228599,
      "double": 241999,
      "infant": 78000
    },
    "seatsLeft": 29,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101053",
    "title": "PKG 1304 | PA | 23SEP-12OCT | KHI-JED-KHI",
    "code": "UP-101053",
    "groupCode": "UG-100675",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-23",
    "returnDate": "12 Oct 2026",
    "nights": 19,
    "makkah": {
      "name": "LAND PREMIUM / LOLO TAUHEED OR SIMILAR",
      "nights": 11,
      "distance": "1100 METER HIJRA ROAD"
    },
    "madinah": {
      "name": "SHAZA HIJRA OR SIMILAR",
      "nights": 8,
      "distance": "850 METER SHAHRAH SALAM SIDE"
    },
    "prices": {
      "sharing": 229599,
      "quad": 236999,
      "triple": 249299,
      "double": 273999,
      "infant": 78000
    },
    "seatsLeft": 30,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100841",
    "title": "PKG 1136 | AIR BLUE | 10SEP-29SEP | KHI-JED-KHI",
    "code": "UP-100841",
    "groupCode": "UG-100630",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-10",
    "returnDate": "29 Sep 2026",
    "nights": 19,
    "makkah": {
      "name": "FUNDAQ HARIS MOHAD BA HARIS OR SIMILAR",
      "nights": 11,
      "distance": "850 METRE IBRAHIM KHALIL ROAD (INSIDE QUBRI)"
    },
    "madinah": {
      "name": "SHAZA MUNAWRA OR SIMILAR",
      "nights": 8,
      "distance": "800 METER KING FAHAD ROAD"
    },
    "prices": {
      "sharing": 235599,
      "quad": 241699,
      "triple": 254899,
      "double": 281199,
      "infant": 78000
    },
    "seatsLeft": 6,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101042",
    "title": "PKG 1292 | FLY JINNAH | 16SEP-05OCT | KHI-JED-KHI",
    "code": "UP-101042",
    "groupCode": "UG-100668",
    "airline": "Fly Jinnah",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-16",
    "returnDate": "05 Oct 2026",
    "nights": 19,
    "makkah": {
      "name": "FUNDAQ HARIS MOHAD BA HARIS OR SIMILAR",
      "nights": 11,
      "distance": "850 METRE IBRAHIM KHALIL ROAD (INSIDE QUBRI)"
    },
    "madinah": {
      "name": "SHAZA AMAN OR SIMILAR",
      "nights": 8,
      "distance": "750 METER SHAHRA SALAM SIDE"
    },
    "prices": {
      "sharing": 235899,
      "quad": 241499,
      "triple": 255299,
      "double": 282999,
      "infant": 78000
    },
    "seatsLeft": 10,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100467",
    "title": "PKG 651 | 9P-FLY-JINNAH | 24SEP-14OCT | KHI-JED-KHI",
    "code": "UP-100467",
    "groupCode": "UG-100419",
    "airline": "Fly Jinnah",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-24",
    "returnDate": "14 Oct 2026",
    "nights": 20,
    "makkah": {
      "name": "FUNDAQ HARIS MOHAD BA HARIS OR SIMILAR",
      "nights": 12,
      "distance": "850 METRE IBRAHIM KHALIL ROAD (INSIDE QUBRI)"
    },
    "madinah": {
      "name": "SHAZA AMAN OR SIMILAR",
      "nights": 8,
      "distance": "750 METER SHAHRA SALAM SIDE"
    },
    "prices": {
      "sharing": 235899,
      "quad": 241499,
      "triple": 255299,
      "double": 282999,
      "infant": 78000
    },
    "seatsLeft": 10,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101039",
    "title": "PKG 1288 | PA | 14SEP-03OCT | KHI-JED-KHI",
    "code": "UP-101039",
    "groupCode": "UG-100665",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-14",
    "returnDate": "03 Oct 2026",
    "nights": 19,
    "makkah": {
      "name": "FUNDAQ HARIS MOHAD BA HARIS OR SIMILAR",
      "nights": 11,
      "distance": "850 METRE IBRAHIM KHALIL ROAD (INSIDE QUBRI)"
    },
    "madinah": {
      "name": "SHAZA MUNAWRA OR SIMILAR",
      "nights": 8,
      "distance": "800 METER KING FAHAD ROAD"
    },
    "prices": {
      "sharing": 237099,
      "quad": 242999,
      "triple": 257399,
      "double": 285999,
      "infant": 78000
    },
    "seatsLeft": 10,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100468",
    "title": "PKG 650 | 9P-FLY-JINNAH | 24SEP-14OCT | KHI-JED-KHI",
    "code": "UP-100468",
    "groupCode": "UG-100420",
    "airline": "Fly Jinnah",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-24",
    "returnDate": "14 Oct 2026",
    "nights": 20,
    "makkah": {
      "name": "FUNDAQ HARIS MOHAD BA HARIS OR SIMILAR",
      "nights": 12,
      "distance": "850 METRE IBRAHIM KHALIL ROAD (INSIDE QUBRI)"
    },
    "madinah": {
      "name": "SHAZA MUNAWRA OR SIMILAR",
      "nights": 8,
      "distance": "800 METER KING FAHAD ROAD"
    },
    "prices": {
      "sharing": 237099,
      "quad": 242999,
      "triple": 257399,
      "double": 285999,
      "infant": 78000
    },
    "seatsLeft": 7,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100772",
    "title": "PKG 645 | 9P-FLY-JINNAH | 15SEP-05OCT | KHI-JED-KHI",
    "code": "UP-100772",
    "groupCode": "UG-100589",
    "airline": "Fly Jinnah",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-15",
    "returnDate": "05 Oct 2026",
    "nights": 20,
    "makkah": {
      "name": "FUNDAQ HARIS MOHAD BA HARIS OR SIMILAR",
      "nights": 12,
      "distance": "850 METRE IBRAHIM KHALIL ROAD (INSIDE QUBRI)"
    },
    "madinah": {
      "name": "SHAZA MUNAWRA OR SIMILAR",
      "nights": 8,
      "distance": "800 METER KING FAHAD ROAD"
    },
    "prices": {
      "sharing": 237299,
      "quad": 243399,
      "triple": 256599,
      "double": 282899,
      "infant": 78000
    },
    "seatsLeft": 3,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100457",
    "title": "PKG 521 | AIR BLUE | 16SEP-05OCT | KHI -JED / JED-KHI",
    "code": "UP-100457",
    "groupCode": "UG-100409",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-16",
    "returnDate": "05 Oct 2026",
    "nights": 19,
    "makkah": {
      "name": "MIRA SHAEB OR SIMILAR",
      "nights": 11,
      "distance": "450 METER HARAM FACING FRONT ROW GAZA SIDE"
    },
    "madinah": {
      "name": "MAHAD AL MADINA 2 OR SIMILAR",
      "nights": 8,
      "distance": "500 METER NEAR BILAL MASJID"
    },
    "prices": {
      "sharing": 241699,
      "quad": 245999,
      "triple": 260599,
      "double": 289999,
      "infant": 78000
    },
    "seatsLeft": 2,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100819",
    "title": "PKG 527 | AIR BLUE | 21SEP-10OCT | KHI -JED / JED-KHI",
    "code": "UP-100819",
    "groupCode": "UG-100618",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-21",
    "returnDate": "10 Oct 2026",
    "nights": 19,
    "makkah": {
      "name": "FUNDAQ HARIS MOHAD BA HARIS OR SIMILAR",
      "nights": 11,
      "distance": "850 METRE IBRAHIM KHALIL ROAD (INSIDE QUBRI)"
    },
    "madinah": {
      "name": "MAHAD AL MADINA 2 OR SIMILAR",
      "nights": 8,
      "distance": "500 METER NEAR BILAL MASJID"
    },
    "prices": {
      "sharing": 241999,
      "quad": 248999,
      "triple": 265399,
      "double": 298099,
      "infant": 78000
    },
    "seatsLeft": 8,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101041",
    "title": "PKG 1291 | FLY JINNAH | 16SEP-05OCT | KHI-JED-KHI",
    "code": "UP-101041",
    "groupCode": "UG-100667",
    "airline": "Fly Jinnah",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-16",
    "returnDate": "05 Oct 2026",
    "nights": 19,
    "makkah": {
      "name": "MIRA SHAEB OR SIMILAR",
      "nights": 11,
      "distance": "450 METER HARAM FACING FRONT ROW GAZA SIDE"
    },
    "madinah": {
      "name": "MAHAD AL MADINA 2 OR SIMILAR",
      "nights": 8,
      "distance": "500 METER NEAR BILAL MASJID"
    },
    "prices": {
      "sharing": 243799,
      "quad": 247899,
      "triple": 263899,
      "double": 295899,
      "infant": 78000
    },
    "seatsLeft": 6,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101036",
    "title": "PKG 521 | AIR BLUE | 16SEP-05OCT | KHI -JED / JED-KHI",
    "code": "UP-101036",
    "groupCode": "UG-100662",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-16",
    "returnDate": "05 Oct 2026",
    "nights": 19,
    "makkah": {
      "name": "MIRA SHAEB OR SIMILAR",
      "nights": 11,
      "distance": "450 METER HARAM FACING FRONT ROW GAZA SIDE"
    },
    "madinah": {
      "name": "MAHAD AL MADINA 2 OR SIMILAR",
      "nights": 8,
      "distance": "500 METER NEAR BILAL MASJID"
    },
    "prices": {
      "sharing": 243799,
      "quad": 247899,
      "triple": 263899,
      "double": 295899,
      "infant": 78000
    },
    "seatsLeft": 12,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100459",
    "title": "PKG 527 | AIR BLUE | 21SEP-10OCT | KHI -JED / JED-KHI",
    "code": "UP-100459",
    "groupCode": "UG-100411",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-21",
    "returnDate": "10 Oct 2026",
    "nights": 19,
    "makkah": {
      "name": "MIRA SHAEB OR SIMILAR",
      "nights": 11,
      "distance": "450 METER HARAM FACING FRONT ROW GAZA SIDE"
    },
    "madinah": {
      "name": "MAHAD AL MADINA 2 OR SIMILAR",
      "nights": 8,
      "distance": "500 METER NEAR BILAL MASJID"
    },
    "prices": {
      "sharing": 243799,
      "quad": 247899,
      "triple": 263899,
      "double": 295899,
      "infant": 78000
    },
    "seatsLeft": 5,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100452",
    "title": "PKG 636 | PK | 12SEP-01SEP | KHI-JED-KHI",
    "code": "UP-100452",
    "groupCode": "UG-100404",
    "airline": "Pakistan International Airlines",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-12",
    "returnDate": "01 Oct 2026",
    "nights": 19,
    "makkah": {
      "name": "ZAD AL BAIT OR SIMILAR",
      "nights": 11,
      "distance": "850 MERTER IBRAHIM KHALIL ROAD"
    },
    "madinah": {
      "name": "DIYAR AL AWS OR SIMILAR",
      "nights": 8,
      "distance": "400 METER - 450 METER ENTERANCE OF QUBA STREET"
    },
    "prices": {
      "sharing": 244299,
      "quad": 250599,
      "triple": 266199,
      "double": 297399,
      "infant": 78000
    },
    "seatsLeft": 12,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101035",
    "title": "PKG 522 | AIR BLUE | 16SEP-05OCT | KHI -JED / JED-KHI",
    "code": "UP-101035",
    "groupCode": "UG-100661",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-16",
    "returnDate": "05 Oct 2026",
    "nights": 19,
    "makkah": {
      "name": "MIRA SHAEB OR SIMILAR",
      "nights": 11,
      "distance": "450 METER HARAM FACING FRONT ROW GAZA SIDE"
    },
    "madinah": {
      "name": "DIYAR AL AWS OR SIMILAR",
      "nights": 8,
      "distance": "400 METER - 450 METER ENTERANCE OF QUBA STREET"
    },
    "prices": {
      "sharing": 244999,
      "quad": 247899,
      "triple": 263899,
      "double": 295899,
      "infant": 78000
    },
    "seatsLeft": 7,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101051",
    "title": "PKG 1302 | FLY-JINNAH | 22SEP-12OCT | KHI-JED-KHI",
    "code": "UP-101051",
    "groupCode": "UG-100673",
    "airline": "Fly Jinnah",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-22",
    "returnDate": "12 Oct 2026",
    "nights": 20,
    "makkah": {
      "name": "MIRA SHAEB OR SIMILAR",
      "nights": 12,
      "distance": "450 METER HARAM FACING FRONT ROW GAZA SIDE"
    },
    "madinah": {
      "name": "DIYAR AL AWS OR SIMILAR",
      "nights": 8,
      "distance": "400 METER - 450 METER ENTERANCE OF QUBA STREET"
    },
    "prices": {
      "sharing": 244999,
      "quad": 247899,
      "triple": 263899,
      "double": 295899,
      "infant": 78000
    },
    "seatsLeft": 20,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101096",
    "title": "PKG 955 | 9P-FLY-JINNAH | 12SEP-03OCT | LHE-JED-LHE",
    "code": "UP-101096",
    "groupCode": "UG-100705",
    "airline": "Fly Jinnah",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-12",
    "returnDate": "03 Oct 2026",
    "nights": 21,
    "makkah": {
      "name": "HOTEL NUMBER ONE 3",
      "nights": 12,
      "distance": "SHUTTLE SERVICE IBRAHIM KHALIL ROAD"
    },
    "madinah": {
      "name": "RETAJ AL MADINA OR SIMILAR",
      "nights": 9,
      "distance": "1200 METER SHUTTLE AWALI SIDE"
    },
    "prices": {
      "sharing": 248599,
      "quad": 251999,
      "triple": 257599,
      "double": 268899,
      "infant": 75000
    },
    "seatsLeft": 2,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100873",
    "title": "PKG 720 | 9P-FLY-JINNAH | 15SEP-06OCT | LHE-JED-LHE",
    "code": "UP-100873",
    "groupCode": "UG-100633",
    "airline": "Fly Jinnah",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-15",
    "returnDate": "06 Oct 2026",
    "nights": 21,
    "makkah": {
      "name": "HOTEL NUMBER ONE 3",
      "nights": 12,
      "distance": "SHUTTLE SERVICE IBRAHIM KHALIL ROAD"
    },
    "madinah": {
      "name": "RETAJ AL MADINA OR SIMILAR",
      "nights": 9,
      "distance": "1200 METER SHUTTLE AWALI SIDE"
    },
    "prices": {
      "sharing": 248599,
      "quad": 251999,
      "triple": 257599,
      "double": 268899,
      "infant": 75000
    },
    "seatsLeft": 17,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101101",
    "title": "PKG 989 | 9P-FLY-JINNAH | 18SEP-09OCT | LHE-JED-LHE",
    "code": "UP-101101",
    "groupCode": "UG-100710",
    "airline": "Fly Jinnah",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-18",
    "returnDate": "09 Oct 2026",
    "nights": 21,
    "makkah": {
      "name": "HOTEL NUMBER ONE 3",
      "nights": 12,
      "distance": "SHUTTLE SERVICE IBRAHIM KHALIL ROAD"
    },
    "madinah": {
      "name": "RETAJ AL MADINA OR SIMILAR",
      "nights": 9,
      "distance": "1200 METER SHUTTLE AWALI SIDE"
    },
    "prices": {
      "sharing": 248599,
      "quad": 251999,
      "triple": 257599,
      "double": 268899,
      "infant": 75000
    },
    "seatsLeft": 10,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100608",
    "title": "PKG 726 | 9P-FLY-JINNAH | 19SEP-10OCT | LHE-JED-LHE",
    "code": "UP-100608",
    "groupCode": "UG-100500",
    "airline": "Fly Jinnah",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-19",
    "returnDate": "10 Oct 2026",
    "nights": 21,
    "makkah": {
      "name": "HOTEL NUMBER ONE 3",
      "nights": 12,
      "distance": "SHUTTLE SERVICE IBRAHIM KHALIL ROAD"
    },
    "madinah": {
      "name": "RETAJ AL MADINA OR SIMILAR",
      "nights": 9,
      "distance": "1200 METER SHUTTLE AWALI SIDE"
    },
    "prices": {
      "sharing": 248599,
      "quad": 251999,
      "triple": 257599,
      "double": 268899,
      "infant": 75000
    },
    "seatsLeft": 10,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100609",
    "title": "PKG 727 | 9P-FLY-JINNAH | 22SEP-13OCT | LHE-JED-LHE",
    "code": "UP-100609",
    "groupCode": "UG-100501",
    "airline": "Fly Jinnah",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-22",
    "returnDate": "13 Oct 2026",
    "nights": 21,
    "makkah": {
      "name": "HOTEL NUMBER ONE 3",
      "nights": 12,
      "distance": "SHUTTLE SERVICE IBRAHIM KHALIL ROAD"
    },
    "madinah": {
      "name": "RETAJ AL MADINA OR SIMILAR",
      "nights": 9,
      "distance": "1200 METER SHUTTLE AWALI SIDE"
    },
    "prices": {
      "sharing": 248599,
      "quad": 251999,
      "triple": 257599,
      "double": 268899,
      "infant": 75000
    },
    "seatsLeft": 20,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101091",
    "title": "PKG 725 | 9P-FLY-JINNAH | 19SEP-10OCT | LHE-JED-LHE",
    "code": "UP-101091",
    "groupCode": "UG-100700",
    "airline": "Fly Jinnah",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-19",
    "returnDate": "10 Oct 2026",
    "nights": 21,
    "makkah": {
      "name": "HOTEL NUMBER ONE 3",
      "nights": 12,
      "distance": "SHUTTLE SERVICE IBRAHIM KHALIL ROAD"
    },
    "madinah": {
      "name": "SHAZA HIJRA OR SIMILAR",
      "nights": 9,
      "distance": "850 METER SHAHRAH SALAM SIDE"
    },
    "prices": {
      "sharing": 250999,
      "quad": 254999,
      "triple": 261599,
      "double": 274999,
      "infant": 75000
    },
    "seatsLeft": 8,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101044",
    "title": "PKG 1293 | FLY JINNAH | 17SEP-07OCT | KHI-JED-KHI",
    "code": "UP-101044",
    "groupCode": "UG-100669",
    "airline": "Fly Jinnah",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-17",
    "returnDate": "07 Oct 2026",
    "nights": 20,
    "makkah": {
      "name": "MUKARAM HIJRA OR SIMILAR",
      "nights": 12,
      "distance": "650-METRE HIJRAH ROAD"
    },
    "madinah": {
      "name": "DIYAR AL AWS OR SIMILAR",
      "nights": 8,
      "distance": "400 METER - 450 METER ENTERANCE OF QUBA STREET"
    },
    "prices": {
      "sharing": 251299,
      "quad": 256999,
      "triple": 275999,
      "double": 313999,
      "infant": 78000
    },
    "seatsLeft": 20,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100461",
    "title": "PKG 528 | AIR BLUE | 21SEP-10OCT | KHI -JED / JED-KHI",
    "code": "UP-100461",
    "groupCode": "UG-100413",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-21",
    "returnDate": "10 Oct 2026",
    "nights": 19,
    "makkah": {
      "name": "MUKARAM HIJRA OR SIMILAR",
      "nights": 11,
      "distance": "650-METRE HIJRAH ROAD"
    },
    "madinah": {
      "name": "DIYAR AL AWS OR SIMILAR",
      "nights": 8,
      "distance": "400 METER - 450 METER ENTERANCE OF QUBA STREET"
    },
    "prices": {
      "sharing": 251299,
      "quad": 256999,
      "triple": 275999,
      "double": 313999,
      "infant": 78000
    },
    "seatsLeft": 15,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100711",
    "title": "PKG 984 | SV | 14SEP-28SEP | LHE-JED-LHE",
    "code": "UP-100711",
    "groupCode": "UG-100547",
    "airline": "Saudi Arabian Airlines",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-14",
    "returnDate": "28 Sep 2026",
    "nights": 14,
    "makkah": {
      "name": "HOTEL NUMBER ONE 3",
      "nights": 7,
      "distance": "SHUTTLE SERVICE IBRAHIM KHALIL ROAD"
    },
    "madinah": {
      "name": "RETAJ AL MADINA OR SIMILAR",
      "nights": 7,
      "distance": "1200 METER SHUTTLE AWALI SIDE"
    },
    "prices": {
      "sharing": 252499,
      "quad": 255199,
      "triple": 259599,
      "double": 268399,
      "infant": 75000
    },
    "seatsLeft": 24,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101047",
    "title": "PKG 1301 | FLY-JINNAH | 21SEP-11OCT | KHI-JED-KHI",
    "code": "UP-101047",
    "groupCode": "UG-100672",
    "airline": "Fly Jinnah",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-21",
    "returnDate": "11 Oct 2026",
    "nights": 20,
    "makkah": {
      "name": "MUKARAM HIJRA OR SIMILAR",
      "nights": 12,
      "distance": "650-METRE HIJRAH ROAD"
    },
    "madinah": {
      "name": "SHAZA ZAFRANI OR SIMILAR",
      "nights": 8,
      "distance": "350 METER - 400 METER SHAHRAH SALAM SIDE"
    },
    "prices": {
      "sharing": 252499,
      "quad": 258499,
      "triple": 277999,
      "double": 316999,
      "infant": 78000
    },
    "seatsLeft": 18,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100734",
    "title": "PKG 1003 | SV | 22SEP-12OCT | MUX-JED-MUX",
    "code": "UP-100734",
    "groupCode": "UG-100566",
    "airline": "Saudi Arabian Airlines",
    "route": "MUX-JED",
    "from": "MUX",
    "departDate": "2026-09-22",
    "returnDate": "12 Oct 2026",
    "nights": 20,
    "makkah": {
      "name": "HOTEL NUMBER ONE 3",
      "nights": 12,
      "distance": "SHUTTLE SERVICE IBRAHIM KHALIL ROAD"
    },
    "madinah": {
      "name": "RETAJ AL MADINA OR SIMILAR",
      "nights": 8,
      "distance": "1200 METER SHUTTLE AWALI SIDE"
    },
    "prices": {
      "sharing": 255599,
      "quad": 258999,
      "triple": 264599,
      "double": 275899,
      "infant": 75000
    },
    "seatsLeft": 8,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100933",
    "title": "PKG 977 | SV | 15SEP-05OCT | LHE-JED-LHE",
    "code": "UP-100933",
    "groupCode": "UG-100540",
    "airline": "Saudi Arabian Airlines",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-15",
    "returnDate": "05 Oct 2026",
    "nights": 20,
    "makkah": {
      "name": "HOTEL NUMBER ONE 3",
      "nights": 12,
      "distance": "SHUTTLE SERVICE IBRAHIM KHALIL ROAD"
    },
    "madinah": {
      "name": "RETAJ AL MADINA OR SIMILAR",
      "nights": 8,
      "distance": "1200 METER SHUTTLE AWALI SIDE"
    },
    "prices": {
      "sharing": 255599,
      "quad": 258999,
      "triple": 264599,
      "double": 275899,
      "infant": 75000
    },
    "seatsLeft": 6,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101125",
    "title": "PKG 1004 | SV | 29SEP-19OCT | MUX-JED-MUX",
    "code": "UP-101125",
    "groupCode": "UG-100723",
    "airline": "Saudi Arabian Airlines",
    "route": "MUX-JED",
    "from": "MUX",
    "departDate": "2026-09-29",
    "returnDate": "19 Oct 2026",
    "nights": 20,
    "makkah": {
      "name": "HOTEL NUMBER ONE 3",
      "nights": 12,
      "distance": "SHUTTLE SERVICE IBRAHIM KHALIL ROAD"
    },
    "madinah": {
      "name": "SHAZA HIJRA OR SIMILAR",
      "nights": 8,
      "distance": "850 METER SHAHRAH SALAM SIDE"
    },
    "prices": {
      "sharing": 257999,
      "quad": 261999,
      "triple": 268599,
      "double": 281999,
      "infant": 75000
    },
    "seatsLeft": 4,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101067",
    "title": "PKG 997 | SV | 13SEP-10OCT | MUX-JED-MUX",
    "code": "UP-101067",
    "groupCode": "UG-100684",
    "airline": "Saudi Arabian Airlines",
    "route": "MUX-JED",
    "from": "MUX",
    "departDate": "2026-09-13",
    "returnDate": "10 Oct 2026",
    "nights": 27,
    "makkah": {
      "name": "HOTEL NUMBER ONE 3",
      "nights": 17,
      "distance": "SHUTTLE SERVICE IBRAHIM KHALIL ROAD"
    },
    "madinah": {
      "name": "RETAJ AL MADINA OR SIMILAR",
      "nights": 10,
      "distance": "1200 METER SHUTTLE AWALI SIDE"
    },
    "prices": {
      "sharing": 258699,
      "quad": 263199,
      "triple": 270499,
      "double": 285299,
      "infant": 75000
    },
    "seatsLeft": 2,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101045",
    "title": "PKG 1294 | PA | 17SEP-06OCT | KHI-JED-KHI",
    "code": "UP-101045",
    "groupCode": "UG-100670",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-17",
    "returnDate": "06 Oct 2026",
    "nights": 19,
    "makkah": {
      "name": "MUKARAM HIJRA OR SIMILAR",
      "nights": 11,
      "distance": "650-METRE HIJRAH ROAD"
    },
    "madinah": {
      "name": "ABRAJ TABAH SILVER OR SIMILAR",
      "nights": 8,
      "distance": "200 METER MARKAZIA"
    },
    "prices": {
      "sharing": 264599,
      "quad": 273599,
      "triple": 298099,
      "double": 347199,
      "infant": 78000
    },
    "seatsLeft": 30,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101090",
    "title": "PKG 723 | 9P-FLY-JINNAH | 18SEP-07OCT | LHE-JED-LHE",
    "code": "UP-101090",
    "groupCode": "UG-100699",
    "airline": "Fly Jinnah",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-18",
    "returnDate": "07 Oct 2026",
    "nights": 19,
    "makkah": {
      "name": "LAND PREMIUM / LOLO TAUHEED OR SIMILAR",
      "nights": 11,
      "distance": "1100 METER HIJRA ROAD"
    },
    "madinah": {
      "name": "SHAZA HIJRA OR SIMILAR",
      "nights": 8,
      "distance": "850 METER SHAHRAH SALAM SIDE"
    },
    "prices": {
      "sharing": 264599,
      "quad": 271999,
      "triple": 284299,
      "double": 308999,
      "infant": 75000
    },
    "seatsLeft": 7,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101099",
    "title": "PKG 723 | 9P-FLY-JINNAH | 18SEP-09OCT | LHE-JED-LHE",
    "code": "UP-101099",
    "groupCode": "UG-100708",
    "airline": "Fly Jinnah",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-18",
    "returnDate": "09 Oct 2026",
    "nights": 21,
    "makkah": {
      "name": "LAND PREMIUM / LOLO TAUHEED OR SIMILAR",
      "nights": 12,
      "distance": "1100 METER HIJRA ROAD"
    },
    "madinah": {
      "name": "SHAZA HIJRA OR SIMILAR",
      "nights": 9,
      "distance": "850 METER SHAHRAH SALAM SIDE"
    },
    "prices": {
      "sharing": 264599,
      "quad": 271999,
      "triple": 284299,
      "double": 308999,
      "infant": 75000
    },
    "seatsLeft": 10,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101105",
    "title": "PKG 983 | SV | 12SEP-26SEP | LHE-JED-LHE",
    "code": "UP-101105",
    "groupCode": "UG-100714",
    "airline": "Saudi Arabian Airlines",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-12",
    "returnDate": "26 Sep 2026",
    "nights": 14,
    "makkah": {
      "name": "FUNDAQ HARIS MOHAD BA HARIS OR SIMILAR",
      "nights": 7,
      "distance": "850 METRE IBRAHIM KHALIL ROAD (INSIDE QUBRI)"
    },
    "madinah": {
      "name": "SHAZA AMAN OR SIMILAR",
      "nights": 7,
      "distance": "750 METER SHAHRA SALAM SIDE"
    },
    "prices": {
      "sharing": 266799,
      "quad": 270999,
      "triple": 280699,
      "double": 300099,
      "infant": 75000
    },
    "seatsLeft": 6,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100456",
    "title": "PKG 638 | PK | 17SEP-06OCT | KHI-JED-KHI",
    "code": "UP-100456",
    "groupCode": "UG-100408",
    "airline": "Pakistan International Airlines",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-17",
    "returnDate": "06 Oct 2026",
    "nights": 19,
    "makkah": {
      "name": "MATHER AL JIWAR OR SIMILAR",
      "nights": 11,
      "distance": "550 METER HIJRA ROAD"
    },
    "madinah": {
      "name": "SHAZA ZAFRANI OR SIMILAR",
      "nights": 8,
      "distance": "350 METER - 400 METER SHAHRAH SALAM SIDE"
    },
    "prices": {
      "sharing": 266799,
      "quad": 275299,
      "triple": 299099,
      "double": 346799,
      "infant": 78000
    },
    "seatsLeft": 2,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101114",
    "title": "PKG 987 | SV | 22SEP-07OCT | LHE-JED-LHE",
    "code": "UP-101114",
    "groupCode": "UG-100717",
    "airline": "Saudi Arabian Airlines",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-22",
    "returnDate": "07 Oct 2026",
    "nights": 15,
    "makkah": {
      "name": "FUNDAQ HARIS MOHAD BA HARIS OR SIMILAR",
      "nights": 8,
      "distance": "850 METRE IBRAHIM KHALIL ROAD (INSIDE QUBRI)"
    },
    "madinah": {
      "name": "SHAZA MUNAWRA OR SIMILAR",
      "nights": 7,
      "distance": "800 METER KING FAHAD ROAD"
    },
    "prices": {
      "sharing": 267899,
      "quad": 272399,
      "triple": 282499,
      "double": 302799,
      "infant": 75000
    },
    "seatsLeft": 18,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101097",
    "title": "PKG 955 | 9P-FLY-JINNAH | 12SEP-03OCT | LHE-JED-LHE",
    "code": "UP-101097",
    "groupCode": "UG-100706",
    "airline": "Fly Jinnah",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-12",
    "returnDate": "03 Oct 2026",
    "nights": 21,
    "makkah": {
      "name": "FUNDAQ HARIS MOHAD BA HARIS OR SIMILAR",
      "nights": 12,
      "distance": "850 METRE IBRAHIM KHALIL ROAD (INSIDE QUBRI)"
    },
    "madinah": {
      "name": "SHAZA AMAN OR SIMILAR",
      "nights": 9,
      "distance": "750 METER SHAHRA SALAM SIDE"
    },
    "prices": {
      "sharing": 270899,
      "quad": 276499,
      "triple": 290299,
      "double": 317999,
      "infant": 75000
    },
    "seatsLeft": 2,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100733",
    "title": "PKG 1002 | SV | 22SEP-12OCT | MUX-JED-MUX",
    "code": "UP-100733",
    "groupCode": "UG-100565",
    "airline": "Saudi Arabian Airlines",
    "route": "MUX-JED",
    "from": "MUX",
    "departDate": "2026-09-22",
    "returnDate": "12 Oct 2026",
    "nights": 20,
    "makkah": {
      "name": "LAND PREMIUM / LOLO TAUHEED OR SIMILAR",
      "nights": 12,
      "distance": "1100 METER HIJRA ROAD"
    },
    "madinah": {
      "name": "SHAZA HIJRA OR SIMILAR",
      "nights": 8,
      "distance": "850 METER SHAHRAH SALAM SIDE"
    },
    "prices": {
      "sharing": 271599,
      "quad": 278999,
      "triple": 291299,
      "double": 315999,
      "infant": 75000
    },
    "seatsLeft": 5,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101055",
    "title": "PKG 1305 | PA | 24SEP-13OCT | KHI-JED-KHI",
    "code": "UP-101055",
    "groupCode": "UG-100676",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-24",
    "returnDate": "13 Oct 2026",
    "nights": 19,
    "makkah": {
      "name": "MATHER AL JIWAR OR SIMILAR",
      "nights": 11,
      "distance": "550 METER HIJRA ROAD"
    },
    "madinah": {
      "name": "ABRAJ TABAH SILVER OR SIMILAR",
      "nights": 8,
      "distance": "200 METER MARKAZIA"
    },
    "prices": {
      "sharing": 272799,
      "quad": 281499,
      "triple": 308699,
      "double": 363099,
      "infant": 78000
    },
    "seatsLeft": 30,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101093",
    "title": "PKG 737 | AIR BLUE | 19SEP-09OCT | LHE-JED-LHE",
    "code": "UP-101093",
    "groupCode": "UG-100702",
    "airline": "AirBlue",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-19",
    "returnDate": "09 Oct 2026",
    "nights": 20,
    "makkah": {
      "name": "MIRA SHAEB OR SIMILAR",
      "nights": 12,
      "distance": "450 METER HARAM FACING FRONT ROW GAZA SIDE"
    },
    "madinah": {
      "name": "SHAZA MUNAWRA OR SIMILAR",
      "nights": 8,
      "distance": "800 METER KING FAHAD ROAD"
    },
    "prices": {
      "sharing": 273899,
      "quad": 276899,
      "triple": 290799,
      "double": 318799,
      "infant": 75000
    },
    "seatsLeft": 14,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100713",
    "title": "PKG 986 | SV | 22SEP-07OCT | LHE-JED-LHE",
    "code": "UP-100713",
    "groupCode": "UG-100549",
    "airline": "Saudi Arabian Airlines",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-22",
    "returnDate": "07 Oct 2026",
    "nights": 15,
    "makkah": {
      "name": "FUNDAQ HARIS MOHAD BA HARIS OR SIMILAR",
      "nights": 8,
      "distance": "850 METRE IBRAHIM KHALIL ROAD (INSIDE QUBRI)"
    },
    "madinah": {
      "name": "SHAZA ZAFRANI OR SIMILAR",
      "nights": 7,
      "distance": "350 METER - 400 METER SHAHRAH SALAM SIDE"
    },
    "prices": {
      "sharing": 274199,
      "quad": 278999,
      "triple": 291299,
      "double": 315999,
      "infant": 75000
    },
    "seatsLeft": 25,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100875",
    "title": "PKG 738 | AIR BLUE | 19SEP-09OCT | LHE-JED-LHE",
    "code": "UP-100875",
    "groupCode": "UG-100635",
    "airline": "AirBlue",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-19",
    "returnDate": "09 Oct 2026",
    "nights": 20,
    "makkah": {
      "name": "MIRA SHAEB OR SIMILAR",
      "nights": 12,
      "distance": "450 METER HARAM FACING FRONT ROW GAZA SIDE"
    },
    "madinah": {
      "name": "MAHAD AL MADINA 2 OR SIMILAR",
      "nights": 8,
      "distance": "500 METER NEAR BILAL MASJID"
    },
    "prices": {
      "sharing": 278799,
      "quad": 282899,
      "triple": 298899,
      "double": 330899,
      "infant": 75000
    },
    "seatsLeft": 11,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100460",
    "title": "PKG 637 | PK | 17SEP-06SOCT | KHI-JED-KHI",
    "code": "UP-100460",
    "groupCode": "UG-100412",
    "airline": "Pakistan International Airlines",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-17",
    "returnDate": "06 Oct 2026",
    "nights": 19,
    "makkah": {
      "name": "MATHER AL JIWAR OR SIMILAR",
      "nights": 11,
      "distance": "550 METER HIJRA ROAD"
    },
    "madinah": {
      "name": "ABRAJ TABAH SILVER OR SIMILAR",
      "nights": 8,
      "distance": "200 METER MARKAZIA"
    },
    "prices": {
      "sharing": 280199,
      "quad": 291999,
      "triple": 321399,
      "double": 380199,
      "infant": 78000
    },
    "seatsLeft": 3,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100709",
    "title": "PKG 982 | SV | 12SEP-26SEP | LHE-JED-LHE",
    "code": "UP-100709",
    "groupCode": "UG-100545",
    "airline": "Saudi Arabian Airlines",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-12",
    "returnDate": "26 Sep 2026",
    "nights": 14,
    "makkah": {
      "name": "MUKARAM HIJRA OR SIMILAR",
      "nights": 7,
      "distance": "650-METRE HIJRAH ROAD"
    },
    "madinah": {
      "name": "SHAZA ZAFRANI OR SIMILAR",
      "nights": 7,
      "distance": "350 METER - 400 METER SHAHRAH SALAM SIDE"
    },
    "prices": {
      "sharing": 281699,
      "quad": 285099,
      "triple": 297999,
      "double": 323699,
      "infant": 75000
    },
    "seatsLeft": 1,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101109",
    "title": "PKG 985 | SV | 14SEP-28SEP | LHE-JED-LHE",
    "code": "UP-101109",
    "groupCode": "UG-100715",
    "airline": "Saudi Arabian Airlines",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-14",
    "returnDate": "28 Sep 2026",
    "nights": 14,
    "makkah": {
      "name": "MATHER AL JIWAR OR SIMILAR",
      "nights": 7,
      "distance": "550 METER HIJRA ROAD"
    },
    "madinah": {
      "name": "SHAZA ZAFRANI OR SIMILAR",
      "nights": 7,
      "distance": "350 METER - 400 METER SHAHRAH SALAM SIDE"
    },
    "prices": {
      "sharing": 283699,
      "quad": 288199,
      "triple": 303599,
      "double": 334499,
      "infant": 75000
    },
    "seatsLeft": 4,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101112",
    "title": "PKG 981 | SV | 21SEP-06OCT | LHE-JED-LHE",
    "code": "UP-101112",
    "groupCode": "UG-100716",
    "airline": "Saudi Arabian Airlines",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-21",
    "returnDate": "06 Oct 2026",
    "nights": 15,
    "makkah": {
      "name": "MATHER AL JIWAR OR SIMILAR",
      "nights": 8,
      "distance": "550 METER HIJRA ROAD"
    },
    "madinah": {
      "name": "SHAZA ZAFRANI OR SIMILAR",
      "nights": 7,
      "distance": "350 METER - 400 METER SHAHRAH SALAM SIDE"
    },
    "prices": {
      "sharing": 283699,
      "quad": 288199,
      "triple": 303599,
      "double": 334499,
      "infant": 75000
    },
    "seatsLeft": 22,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101070",
    "title": "PKG 972 | SV | 16SEP-06OCT | LHE-JED-LHE",
    "code": "UP-101070",
    "groupCode": "UG-100685",
    "airline": "Saudi Arabian Airlines",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-16",
    "returnDate": "06 Oct 2026",
    "nights": 20,
    "makkah": {
      "name": "MIRA SHAEB OR SIMILAR",
      "nights": 12,
      "distance": "450 METER HARAM FACING FRONT ROW GAZA SIDE"
    },
    "madinah": {
      "name": "MAHAD AL MADINA 2 OR SIMILAR",
      "nights": 8,
      "distance": "500 METER NEAR BILAL MASJID"
    },
    "prices": {
      "sharing": 285799,
      "quad": 289899,
      "triple": 305899,
      "double": 337899,
      "infant": 75000
    },
    "seatsLeft": 2,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101085",
    "title": "PKG 1317 | SV | 16SEP-06OCT | LHE-JED-LHE",
    "code": "UP-101085",
    "groupCode": "UG-100694",
    "airline": "Saudi Arabian Airlines",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-16",
    "returnDate": "06 Oct 2026",
    "nights": 20,
    "makkah": {
      "name": "MIRA SHAEB OR SIMILAR",
      "nights": 12,
      "distance": "450 METER HARAM FACING FRONT ROW GAZA SIDE"
    },
    "madinah": {
      "name": "MAHAD AL MADINA 2 OR SIMILAR",
      "nights": 8,
      "distance": "500 METER NEAR BILAL MASJID"
    },
    "prices": {
      "sharing": 285799,
      "quad": 289899,
      "triple": 305899,
      "double": 337899,
      "infant": 75000
    },
    "seatsLeft": 1,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101122",
    "title": "PKG 1001 | SV | 16SEP-06OCT | MUX-JED-MUX",
    "code": "UP-101122",
    "groupCode": "UG-100722",
    "airline": "Saudi Arabian Airlines",
    "route": "MUX-JED",
    "from": "MUX",
    "departDate": "2026-09-16",
    "returnDate": "06 Oct 2026",
    "nights": 20,
    "makkah": {
      "name": "MIRA SHAEB OR SIMILAR",
      "nights": 12,
      "distance": "450 METER HARAM FACING FRONT ROW GAZA SIDE"
    },
    "madinah": {
      "name": "SHAZA ZAFRANI OR SIMILAR",
      "nights": 8,
      "distance": "350 METER - 400 METER SHAHRAH SALAM SIDE"
    },
    "prices": {
      "sharing": 288199,
      "quad": 291399,
      "triple": 307899,
      "double": 340899,
      "infant": 75000
    },
    "seatsLeft": 2,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100707",
    "title": "PKG 980 | SV | 21SEP-06OCT | LHE-JED-LHE",
    "code": "UP-100707",
    "groupCode": "UG-100543",
    "airline": "Saudi Arabian Airlines",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-21",
    "returnDate": "06 Oct 2026",
    "nights": 15,
    "makkah": {
      "name": "MATHER AL JIWAR OR SIMILAR",
      "nights": 8,
      "distance": "550 METER HIJRA ROAD"
    },
    "madinah": {
      "name": "ABRAJ TABAH SILVER OR SIMILAR",
      "nights": 7,
      "distance": "200 METER MARKAZIA"
    },
    "prices": {
      "sharing": 294299,
      "quad": 301399,
      "triple": 321199,
      "double": 360899,
      "infant": 75000
    },
    "seatsLeft": 20,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101089",
    "title": "PKG 719 | 9P-FLY-JINNAH | 14SEP-04OCT | LHE-JED-LHE",
    "code": "UP-101089",
    "groupCode": "UG-100698",
    "airline": "Fly Jinnah",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-14",
    "returnDate": "04 Oct 2026",
    "nights": 20,
    "makkah": {
      "name": "MATHER AL JIWAR OR SIMILAR",
      "nights": 12,
      "distance": "550 METER HIJRA ROAD"
    },
    "madinah": {
      "name": "SHAZA ZAFRANI OR SIMILAR",
      "nights": 8,
      "distance": "350 METER - 400 METER SHAHRAH SALAM SIDE"
    },
    "prices": {
      "sharing": 295699,
      "quad": 301399,
      "triple": 323599,
      "double": 367899,
      "infant": 75000
    },
    "seatsLeft": 6,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100603",
    "title": "PKG 721 | 9P-FLY-JINNAH | 15SEP-06OCT | LHE-JED-LHE",
    "code": "UP-100603",
    "groupCode": "UG-100495",
    "airline": "Fly Jinnah",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-15",
    "returnDate": "06 Oct 2026",
    "nights": 21,
    "makkah": {
      "name": "MATHER AL JIWAR OR SIMILAR",
      "nights": 12,
      "distance": "550 METER HIJRA ROAD"
    },
    "madinah": {
      "name": "SHAZA ZAFRANI OR SIMILAR",
      "nights": 9,
      "distance": "350 METER - 400 METER SHAHRAH SALAM SIDE"
    },
    "prices": {
      "sharing": 295699,
      "quad": 301399,
      "triple": 323599,
      "double": 367899,
      "infant": 75000
    },
    "seatsLeft": 5,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101241",
    "title": "PKG 964 | SV | 17SEP-07OCT | LHE-JED-LHE",
    "code": "UP-101241",
    "groupCode": "UG-100687",
    "airline": "Saudi Arabian Airlines",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-17",
    "returnDate": "07 Oct 2026",
    "nights": 20,
    "makkah": {
      "name": "MATHER AL JIWAR OR SIMILAR",
      "nights": 12,
      "distance": "550 METER HIJRA ROAD"
    },
    "madinah": {
      "name": "SHAZA ZAFRANI OR SIMILAR",
      "nights": 8,
      "distance": "350 METER - 400 METER SHAHRAH SALAM SIDE"
    },
    "prices": {
      "sharing": 302699,
      "quad": 308399,
      "triple": 330599,
      "double": 374899,
      "infant": 75000
    },
    "seatsLeft": 15,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-100604",
    "title": "PKG 722 | 9P-FLY-JINNAH | 18SEP-07OCT | LHE-JED-LHE",
    "code": "UP-100604",
    "groupCode": "UG-100496",
    "airline": "Fly Jinnah",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-18",
    "returnDate": "07 Oct 2026",
    "nights": 19,
    "makkah": {
      "name": "MATHER AL JIWAR OR SIMILAR",
      "nights": 11,
      "distance": "550 METER HIJRA ROAD"
    },
    "madinah": {
      "name": "ABRAJ TABAH SILVER OR SIMILAR",
      "nights": 8,
      "distance": "200 METER MARKAZIA"
    },
    "prices": {
      "sharing": 307799,
      "quad": 316499,
      "triple": 343699,
      "double": 398099,
      "infant": 75000
    },
    "seatsLeft": 10,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  },
  {
    "id": "UP-101092",
    "title": "PKG 724 | 9P-FLY-JINNAH | 19SEP-09OCT | LHE-JED-LHE",
    "code": "UP-101092",
    "groupCode": "UG-100701",
    "airline": "Fly Jinnah",
    "route": "LHE-JED",
    "from": "LHE",
    "departDate": "2026-09-19",
    "returnDate": "09 Oct 2026",
    "nights": 20,
    "makkah": {
      "name": "MATHER AL JIWAR OR SIMILAR",
      "nights": 12,
      "distance": "550 METER HIJRA ROAD"
    },
    "madinah": {
      "name": "ABRAJ TABAH SILVER OR SIMILAR",
      "nights": 8,
      "distance": "200 METER MARKAZIA"
    },
    "prices": {
      "sharing": 307799,
      "quad": 316499,
      "triple": 343699,
      "double": 398099,
      "infant": 75000
    },
    "seatsLeft": 16,
    "status": "Available",
    "ziyarat": [
      "Taif Ziyarat",
      "Umrah from Taif",
      "Makkah Ziyarat",
      "Madina Ziyarat"
    ]
  }
];
