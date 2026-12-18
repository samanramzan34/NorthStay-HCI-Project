// NorthStay Interactive State & Navigation Logic
const HOTELS = [
  {
    id: "hunza-serena",
    name: "Eagle's Nest & Baltit Heritage Resort",
    valley: "Hunza Valley",
    location: "Karimabad, Hunza",
    price: 18500,
    rating: 4.9,
    reviews: 312,
    tag: "Rakaposhi View",
    img: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=900&q=80",
    amenities: ["Free Breakfast", "Mountain View Balcony", "24/7 Heating", "High-Speed WiFi", "Bonfire Lounge"]
  },
  {
    id: "skardu-shangrila",
    name: "Shangrila Lakefront Wooden Cottages",
    valley: "Skardu",
    location: "Lower Kachura, Skardu",
    price: 24000,
    rating: 4.9,
    reviews: 428,
    tag: "Lakefront Luxury",
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
    amenities: ["Private Lake Deck", "Airport Pickup", "Organic Buffet", "Room Heater", "Guided Jeep Tours"]
  },
  {
    id: "swat-malamjabba",
    name: "Pine Crest Alpine Resort & Spa",
    valley: "Swat Valley",
    location: "Malam Jabba, Swat",
    price: 14500,
    rating: 4.7,
    reviews: 195,
    tag: "Ski & Pine Forest",
    img: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80",
    amenities: ["Ski Slope Access", "Pine Forest View", "Free Parking", "Hot Water 24/7", "Family Suites"]
  },
  {
    id: "naran-river",
    name: "Kunhar Riverside Boutique Hotel",
    valley: "Naran Kaghan",
    location: "Main Bypass, Naran",
    price: 12000,
    rating: 4.6,
    reviews: 240,
    tag: "Riverside Stay",
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
    amenities: ["River View", "BBQ Terrace", "Saif-ul-Malook Jeep Desk", "Free Breakfast", "Power Backup"]
  },
  {
    id: "attabad-glamp",
    name: "Attabad Turquoise Sky Domes",
    valley: "Hunza Valley",
    location: "Gojal, Attabad Lake",
    price: 29500,
    rating: 5.0,
    reviews: 164,
    tag: "Luxury Glamping",
    img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80",
    amenities: ["Panoramic Glass Dome", "Kayaking Access", "Private Butler", "Stargazing Deck", "All Meals Included"]
  },
  {
    id: "fairy-meadows",
    name: "Nanga Parbat Base Wooden Cabins",
    valley: "Fairy Meadows",
    location: "Raikot Face, Diamer",
    price: 16000,
    rating: 4.8,
    reviews: 210,
    tag: "8,126m Peak View",
    img: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=900&q=80",
    amenities: ["Nanga Parbat Direct View", "Nightly Campfire", "Traditional Dinner", "Trekking Guide", "Warm Quilts"]
  }
];

function selectHotel(hotelId) {
  localStorage.setItem("selectedHotelId", hotelId);
  window.location.href = "hotel-details.html";
}

function getSelectedHotel() {
  const id = localStorage.getItem("selectedHotelId") || "hunza-serena";
  return HOTELS.find(h => h.id === id) || HOTELS[0];
}

function selectRoom(roomName, roomPrice) {
  localStorage.setItem("selectedRoomName", roomName);
  localStorage.setItem("selectedRoomPrice", roomPrice);
  window.location.href = "booking.html";
}

function saveBookingDetails(e) {
  e.preventDefault();
  const checkin = document.getElementById("checkin").value;
  const checkout = document.getElementById("checkout").value;
  const guests = document.getElementById("guests").value;
  const nights = parseInt(document.getElementById("nights").value) || 2;
  const guestName = document.getElementById("guestName").value;
  const guestEmail = document.getElementById("guestEmail").value;
  const guestPhone = document.getElementById("guestPhone").value;

  if (checkout <= checkin) {
    alert("Check-out date must be after Check-in date!");
    return;
  }

  localStorage.setItem("bookingData", JSON.stringify({
    checkin, checkout, guests, nights, guestName, guestEmail, guestPhone
  }));
  window.location.href = "checkout.html";
}

function completePayment(e) {
  e.preventDefault();
  const hotel = getSelectedHotel();
  const roomName = localStorage.getItem("selectedRoomName") || "Deluxe Mountain View Room";
  const roomPrice = parseInt(localStorage.getItem("selectedRoomPrice")) || hotel.price;
  const booking = JSON.parse(localStorage.getItem("bookingData")) || {
    checkin: "2026-06-15", checkout: "2026-06-18", guests: "2 Adults", nights: 3,
    guestName: "Saman Ramzan", guestEmail: "saman@northstay.pk", guestPhone: "+92 300 1234567"
  };
  const refId = "NS-" + Math.floor(100000 + Math.random() * 900000);
  const total = (roomPrice * booking.nights) + 1500;

  const confirmed = {
    refId,
    hotelName: hotel.name,
    location: hotel.location,
    roomName,
    ...booking,
    total
  };

  localStorage.setItem("latestBooking", JSON.stringify(confirmed));
  const trips = JSON.parse(localStorage.getItem("myTrips") || "[]");
  trips.unshift(confirmed);
  localStorage.setItem("myTrips", JSON.stringify(trips));

  window.location.href = "confirmation.html";
}
