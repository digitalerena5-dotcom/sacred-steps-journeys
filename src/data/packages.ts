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
    "returnDate": null,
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
    "returnDate": null,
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
    "returnDate": null,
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
    "returnDate": null,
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
    "id": "UP-101177",
    "title": "PKG 1446 | AIR BLUE | 01OCT-20OCT | KHI-JED-KHI",
    "code": "UP-101177",
    "groupCode": "UG-100751",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-10-01",
    "returnDate": null,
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
      "sharing": 214499,
      "quad": 218299,
      "triple": 224599,
      "double": 237299,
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
    "id": "UP-101040",
    "title": "PKG 1289 | FLY JINNAH | 15SEP-04OCT | KHI-JED-KHI",
    "code": "UP-101040",
    "groupCode": "UG-100666",
    "airline": "Fly Jinnah",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-15",
    "returnDate": null,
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
    "id": "UP-101059",
    "title": "PKG 1308 | FLY-JINNAH | 28SEP-18OCT | KHI-JED-KHI",
    "code": "UP-101059",
    "groupCode": "UG-100679",
    "airline": "Fly Jinnah",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-28",
    "returnDate": null,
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
      "sharing": 215999,
      "quad": 219999,
      "triple": 226599,
      "double": 239999,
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
    "id": "UP-101209",
    "title": "PKG 1456 | 9P-FLY-JINNAH | 06OCT-26OCT | KHI-JED-KHI",
    "code": "UP-101209",
    "groupCode": "UG-100779",
    "airline": "Fly Jinnah",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-10-06",
    "returnDate": null,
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
      "sharing": 216899,
      "quad": 220799,
      "triple": 227399,
      "double": 240499,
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
    "id": "UP-101104",
    "title": "PKG 1319 | PIA | 19SEP-08OCT | KHI-JED-KHI",
    "code": "UP-101104",
    "groupCode": "UG-100713",
    "airline": "Pakistan International Airlines",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-19",
    "returnDate": null,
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
    "id": "UP-101217",
    "title": "PKG 1470 | 9P-FLY-JINNAH | 18OCT-07NOV | KHI-JED-KHI",
    "code": "UP-101217",
    "groupCode": "UG-100787",
    "airline": "Fly Jinnah",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-10-18",
    "returnDate": null,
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
      "sharing": 218999,
      "quad": 223499,
      "triple": 230899,
      "double": 245799,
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
    "id": "UP-101218",
    "title": "PKG 1471 | 9P-FLY-JINNAH | 18OCT-07NOV | KHI-JED-KHI",
    "code": "UP-101218",
    "groupCode": "UG-100788",
    "airline": "Fly Jinnah",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-10-18",
    "returnDate": null,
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
      "sharing": 220199,
      "quad": 224999,
      "triple": 232899,
      "double": 248799,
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
    "id": "UP-101213",
    "title": "PKG 1474 | 9P-FLY-JINNAH | 21OCT-10NOV | KHI-JED-KHI",
    "code": "UP-101213",
    "groupCode": "UG-100783",
    "airline": "Fly Jinnah",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-10-21",
    "returnDate": null,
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
      "sharing": 221199,
      "quad": 226099,
      "triple": 234399,
      "double": 250999,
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
    "id": "UP-101215",
    "title": "PKG 1475 | 9P-FLY-JINNAH | 21OCT-10NOV | KHI-JED-KHI",
    "code": "UP-101215",
    "groupCode": "UG-100785",
    "airline": "Fly Jinnah",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-10-21",
    "returnDate": null,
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
      "sharing": 222399,
      "quad": 227599,
      "triple": 236399,
      "double": 254099,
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
    "id": "UP-101053",
    "title": "PKG 1304 | PA | 23SEP-12OCT | KHI-JED-KHI",
    "code": "UP-101053",
    "groupCode": "UG-100675",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-23",
    "returnDate": null,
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
    "id": "UP-101060",
    "title": "PKG 1309 | FLY-JINNAH | 29SEP-19OCT | KHI-JED-KHI",
    "code": "UP-101060",
    "groupCode": "UG-100680",
    "airline": "Fly Jinnah",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-29",
    "returnDate": null,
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
      "sharing": 229599,
      "quad": 236999,
      "triple": 249299,
      "double": 273999,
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
    "id": "UP-101178",
    "title": "PKG 1447 | AIR BLUE | 01OCT-20OCT | KHI-JED-KHI",
    "code": "UP-101178",
    "groupCode": "UG-100752",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-10-01",
    "returnDate": null,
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
      "sharing": 234699,
      "quad": 240499,
      "triple": 254199,
      "double": 281699,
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
    "id": "UP-100841",
    "title": "PKG 1136 | AIR BLUE | 10SEP-29SEP | KHI-JED-KHI",
    "code": "UP-100841",
    "groupCode": "UG-100630",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-10",
    "returnDate": null,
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
    "returnDate": null,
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
    "returnDate": null,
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
    "id": "UP-101195",
    "title": "PKG 1464 | AIR BLUE | 12OCT-31OCT | KHI-JED-KHI",
    "code": "UP-101195",
    "groupCode": "UG-100767",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-10-12",
    "returnDate": null,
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
      "sharing": 236699,
      "quad": 236699,
      "triple": 257599,
      "double": 286799,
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
    "id": "UP-101202",
    "title": "PKG 1472 | AIR BLUE | 21OCT-09NOV | KHI-JED-KHI",
    "code": "UP-101202",
    "groupCode": "UG-100773",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-10-21",
    "returnDate": null,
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
      "sharing": 236999,
      "quad": 243299,
      "triple": 257999,
      "double": 287399,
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
    "id": "UP-101039",
    "title": "PKG 1288 | PA | 14SEP-03OCT | KHI-JED-KHI",
    "code": "UP-101039",
    "groupCode": "UG-100665",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-14",
    "returnDate": null,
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
    "returnDate": null,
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
    "returnDate": null,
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
    "id": "UP-101197",
    "title": "PKG 1465 | AIR BLUE | 12OCT-31OCT | KHI-JED-KHI",
    "code": "UP-101197",
    "groupCode": "UG-100769",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-10-12",
    "returnDate": null,
    "nights": 19,
    "makkah": {
      "name": "MIRA SHAEB OR SIMILAR",
      "nights": 11,
      "distance": "450 METER HARAM FACING FRONT ROW GAZA SIDE"
    },
    "madinah": {
      "name": "SHAZA MUNAWRA OR SIMILAR",
      "nights": 8,
      "distance": "800 METER KING FAHAD ROAD"
    },
    "prices": {
      "sharing": 239199,
      "quad": 236699,
      "triple": 257599,
      "double": 286799,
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
    "id": "UP-101186",
    "title": "PKG 1455 | AIR BLUE | 05OCT-24OCT | KHI-JED-KHI",
    "code": "UP-101186",
    "groupCode": "UG-100759",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-10-05",
    "returnDate": null,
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
      "sharing": 240699,
      "quad": 247999,
      "triple": 264299,
      "double": 296799,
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
    "id": "UP-101203",
    "title": "PKG 1472 | AIR BLUE | 21OCT-09NOV | KHI-JED-KHI",
    "code": "UP-101203",
    "groupCode": "UG-100774",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-10-21",
    "returnDate": null,
    "nights": 19,
    "makkah": {
      "name": "MIRA SHAEB OR SIMILAR",
      "nights": 11,
      "distance": "450 METER HARAM FACING FRONT ROW GAZA SIDE"
    },
    "madinah": {
      "name": "SHAZA MUNAWRA OR SIMILAR",
      "nights": 8,
      "distance": "800 METER KING FAHAD ROAD"
    },
    "prices": {
      "sharing": 241499,
      "quad": 245799,
      "triple": 261399,
      "double": 292499,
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
    "id": "UP-101188",
    "title": "PKG 1458 | AIR BLUE | 08OCT-27OCT | KHI-JED-KHI",
    "code": "UP-101188",
    "groupCode": "UG-100761",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-10-08",
    "returnDate": null,
    "nights": 19,
    "makkah": {
      "name": "ZAD AL BAIT OR SIMILAR",
      "nights": 11,
      "distance": "850 MERTER IBRAHIM KHALIL ROAD"
    },
    "madinah": {
      "name": "MAHAD AL MADINA 2 OR SIMILAR",
      "nights": 8,
      "distance": "500 METER NEAR BILAL MASJID"
    },
    "prices": {
      "sharing": 241599,
      "quad": 248999,
      "triple": 265699,
      "double": 298899,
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
    "id": "UP-100457",
    "title": "PKG 521 | AIR BLUE | 16SEP-05OCT | KHI -JED / JED-KHI",
    "code": "UP-100457",
    "groupCode": "UG-100409",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-16",
    "returnDate": null,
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
    "returnDate": null,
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
    "id": "UP-101199",
    "title": "PKG 1466 | AIR BLUE | 15OCT-03NOV | KHI-JED-KHI",
    "code": "UP-101199",
    "groupCode": "UG-100771",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-10-15",
    "returnDate": null,
    "nights": 19,
    "makkah": {
      "name": "ZAD AL BAIT OR SIMILAR",
      "nights": 11,
      "distance": "850 MERTER IBRAHIM KHALIL ROAD"
    },
    "madinah": {
      "name": "MAHAD AL MADINA 2 OR SIMILAR",
      "nights": 8,
      "distance": "500 METER NEAR BILAL MASJID"
    },
    "prices": {
      "sharing": 242999,
      "quad": 250799,
      "triple": 268099,
      "double": 302499,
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
    "id": "UP-101180",
    "title": "PKG 1450 | AIR BLUE | 03OCT-22OCT | KHI-JED-KHI",
    "code": "UP-101180",
    "groupCode": "UG-100754",
    "airline": "AirBlue",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-10-03",
    "returnDate": null,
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
      "sharing": 243199,
      "quad": 247999,
      "triple": 264299,
      "double": 296799,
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
    "id": "UP-101041",
    "title": "PKG 1291 | FLY JINNAH | 16SEP-05OCT | KHI-JED-KHI",
    "code": "UP-101041",
    "groupCode": "UG-100667",
    "airline": "Fly Jinnah",
    "route": "KHI-JED",
    "from": "KHI",
    "departDate": "2026-09-16",
    "returnDate": null,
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
    "returnDate": null,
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
    "returnDate": null,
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
    "returnDate": null,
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
  }
];
