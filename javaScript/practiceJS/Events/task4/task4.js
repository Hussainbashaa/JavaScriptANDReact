const movies = [
  // BOLLYWOOD MOVIES
  {
    title: "3 Idiots",
    category: "Drama",
    year: 2009,
    image:
      "https://images.unsplash.com/photo-1489599314504-bd1cdc6b2684?w=400&h=600&fit=crop",
  },
  {
    title: "Dangal",
    category: "Bollywood",
    year: 2016,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "Zindagi Na Milegi Dobara",
    category: "Bollywood",
    year: 2011,
    image:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop",
  },
  {
    title: "Queen",
    category: "Bollywood",
    year: 2013,
    image:
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
  },
  {
    title: "Pink",
    category: "Bollywood",
    year: 2016,
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=600&fit=crop",
  },
  {
    title: "Andhadhun",
    category: "Bollywood",
    year: 2018,
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=600&fit=crop",
  },
  {
    title: "Gully Boy",
    category: "Bollywood",
    year: 2019,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Taare Zameen Par",
    category: "Bollywood",
    year: 2007,
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=600&fit=crop",
  },
  {
    title: "Article 15",
    category: "Bollywood",
    year: 2019,
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
  },
  {
    title: "Uri: The Surgical Strike",
    category: "Bollywood",
    year: 2019,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "Lagaan",
    category: "Bollywood",
    year: 2001,
    image:
      "https://images.unsplash.com/photo-1566430363312-96b8259dcad0?w=400&h=600&fit=crop",
  },
  {
    title: "Dil Chahta Hai",
    category: "Bollywood",
    year: 2001,
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop",
  },
  {
    title: "Rang De Basanti",
    category: "Bollywood",
    year: 2006,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "My Name is Khan",
    category: "Bollywood",
    year: 2010,
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=600&fit=crop",
  },
  {
    title: "Bhaag Milkha Bhaag",
    category: "Bollywood",
    year: 2013,
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=600&fit=crop",
  },
  {
    title: "Tumhari Sulu",
    category: "Bollywood",
    year: 2017,
    image:
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
  },
  {
    title: "Toilet: Ek Prem Katha",
    category: "Bollywood",
    year: 2017,
    image:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop",
  },
  {
    title: "Newton",
    category: "Bollywood",
    year: 2017,
    image:
      "https://images.unsplash.com/photo-1489599314504-bd1cdc6b2684?w=400&h=600&fit=crop",
  },
  {
    title: "Stree",
    category: "Bollywood",
    year: 2018,
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=600&fit=crop",
  },
  {
    title: "Badhaai Ho",
    category: "Bollywood",
    year: 2018,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "Super 30",
    category: "Bollywood",
    year: 2019,
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=600&fit=crop",
  },
  {
    title: "Mission Mangal",
    category: "Bollywood",
    year: 2019,
    image:
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
  },
  {
    title: "Chhichhore",
    category: "Bollywood",
    year: 2019,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Piku",
    category: "Bollywood",
    year: 2015,
    image:
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
  },
  {
    title: "Haider",
    category: "Bollywood",
    year: 2014,
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
  },
  {
    title: "Highway",
    category: "Bollywood",
    year: 2014,
    image:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop",
  },
  {
    title: "English Vinglish",
    category: "Bollywood",
    year: 2012,
    image:
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
  },
  {
    title: "The Lunchbox",
    category: "Bollywood",
    year: 2013,
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=600&fit=crop",
  },
  {
    title: "Kahaani",
    category: "Bollywood",
    year: 2012,
    image:
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
  },
  {
    title: "Zindagi Kash",
    category: "Bollywood",
    year: 2017,
    image:
      "https://images.unsplash.com/photo-1489599314504-bd1cdc6b2684?w=400&h=600&fit=crop",
  },
  {
    title: "Padmaavat",
    category: "Bollywood",
    year: 2018,
    image:
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
  },
  {
    title: "Raazi",
    category: "Bollywood",
    year: 2018,
    image:
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
  },
  {
    title: "Sholay",
    category: "Bollywood",
    year: 1975,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "Mughal-E-Azam",
    category: "Bollywood",
    year: 1960,
    image:
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
  },
  {
    title: "Mother India",
    category: "Bollywood",
    year: 1957,
    image:
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
  },
  {
    title: "Anand",
    category: "Bollywood",
    year: 1971,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Deewaar",
    category: "Bollywood",
    year: 1975,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "Amar Akbar Anthony",
    category: "Bollywood",
    year: 1977,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Dilwale Dulhania Le Jayenge",
    category: "Bollywood",
    year: 1995,
    image:
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
  },
  {
    title: "Kuch Kuch Hota Hai",
    category: "Bollywood",
    year: 1998,
    image:
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
  },
  {
    title: "Kabhi Khushi Kabhie Gham",
    category: "Bollywood",
    year: 2001,
    image:
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
  },
  {
    title: "Kal Ho Naa Ho",
    category: "Bollywood",
    year: 2003,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Veer-Zaara",
    category: "Bollywood",
    year: 2004,
    image:
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
  },
  {
    title: "Black",
    category: "Bollywood",
    year: 2005,
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
  },
  {
    title: "Lage Raho Munna Bhai",
    category: "Bollywood",
    year: 2006,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Om Shanti Om",
    category: "Bollywood",
    year: 2007,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Jaane Tu... Ya Jaane Na",
    category: "Bollywood",
    year: 2008,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Dev.D",
    category: "Bollywood",
    year: 2009,
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
  },
  {
    title: "Wake Up Sid",
    category: "Bollywood",
    year: 2009,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Udaan",
    category: "Bollywood",
    year: 2010,
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
  },
  {
    title: "Rockstar",
    category: "Bollywood",
    year: 2011,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Gangs of Wasseypur",
    category: "Bollywood",
    year: 2012,
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
  },

  // TOLLYWOOD MOVIES
  {
    title: "Baahubali: The Beginning",
    category: "Tollywood",
    year: 2015,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "Baahubali 2: The Conclusion",
    category: "Tollywood",
    year: 2017,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "RRR",
    category: "Tollywood",
    year: 2022,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "Pushpa: The Rise",
    category: "Tollywood",
    year: 2021,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "Arjun Reddy",
    category: "Tollywood",
    year: 2017,
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=600&fit=crop",
  },
  {
    title: "Rangasthalam",
    category: "Tollywood",
    year: 2018,
    image:
      "https://images.unsplash.com/photo-1566430363312-96b8259dcad0?w=400&h=600&fit=crop",
  },
  {
    title: "Geetha Govindam",
    category: "Tollywood",
    year: 2018,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Jersey",
    category: "Tollywood",
    year: 2019,
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=600&fit=crop",
  },
  {
    title: "Ala Vaikunthapurramuloo",
    category: "Tollywood",
    year: 2020,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Sarileru Neekevvaru",
    category: "Tollywood",
    year: 2020,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "KGF: Chapter 1",
    category: "Tollywood",
    year: 2018,
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
  },
  {
    title: "KGF: Chapter 2",
    category: "Tollywood",
    year: 2022,
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
  },
  {
    title: "Magadheera",
    category: "Tollywood",
    year: 2009,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "Eega",
    category: "Tollywood",
    year: 2012,
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=600&fit=crop",
  },
  {
    title: "Chatrapathi",
    category: "Tollywood",
    year: 2005,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "Vikramarkudu",
    category: "Tollywood",
    year: 2006,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "Yamadonga",
    category: "Tollywood",
    year: 2007,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Ready",
    category: "Tollywood",
    year: 2008,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Kick",
    category: "Tollywood",
    year: 2009,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "Brindavanam",
    category: "Tollywood",
    year: 2010,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Dookudu",
    category: "Tollywood",
    year: 2011,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "Businessman",
    category: "Tollywood",
    year: 2012,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "Seethamma Vakitlo Sirimalle Chettu",
    category: "Tollywood",
    year: 2013,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "1: Nenokkadine",
    category: "Tollywood",
    year: 2014,
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
  },
  {
    title: "Srimanthudu",
    category: "Tollywood",
    year: 2015,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Janatha Garage",
    category: "Tollywood",
    year: 2016,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "Khaidi No. 150",
    category: "Tollywood",
    year: 2017,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "Fidaa",
    category: "Tollywood",
    year: 2017,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Mahanati",
    category: "Tollywood",
    year: 2018,
    image:
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop",
  },
  {
    title: "C/O Kancharapalem",
    category: "Tollywood",
    year: 2018,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Agent Sai Srinivasa Athreya",
    category: "Tollywood",
    year: 2019,
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=600&fit=crop",
  },
  {
    title: "Majili",
    category: "Tollywood",
    year: 2019,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Dear Comrade",
    category: "Tollywood",
    year: 2019,
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=600&fit=crop",
  },
  {
    title: "World Famous Lover",
    category: "Tollywood",
    year: 2020,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "V",
    category: "Tollywood",
    year: 2020,
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
  },
  {
    title: "Colour Photo",
    category: "Tollywood",
    year: 2020,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Krack",
    category: "Tollywood",
    year: 2021,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "Vakeel Saab",
    category: "Tollywood",
    year: 2021,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "Love Story",
    category: "Tollywood",
    year: 2021,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Shyam Singha Roy",
    category: "Tollywood",
    year: 2021,
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
  },
  {
    title: "Radhe Shyam",
    category: "Tollywood",
    year: 2022,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Sita Ramam",
    category: "Tollywood",
    year: 2022,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Bheemla Nayak",
    category: "Tollywood",
    year: 2022,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
  {
    title: "F2: Fun and Frustration",
    category: "Tollywood",
    year: 2019,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "F3: Fun and Frustration",
    category: "Tollywood",
    year: 2022,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "HIT: The First Case",
    category: "Tollywood",
    year: 2020,
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=600&fit=crop",
  },
  {
    title: "HIT: The Second Case",
    category: "Tollywood",
    year: 2022,
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=600&fit=crop",
  },
  {
    title: "Karthikeya 2",
    category: "Tollywood",
    year: 2022,
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
  },
  {
    title: "Ante Sundaraniki",
    category: "Tollywood",
    year: 2022,
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  },
  {
    title: "Major",
    category: "Tollywood",
    year: 2022,
    image:
      "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
  },
];

let card = document.getElementById("body-container");
let options = document.getElementById("options");

const show = (movies) => {
  card.innerHTML = movies
    .map(
      (movie) =>
        `<div class="card">
<div class="img-c"><img src=${movie.image}  class="img">
 <h4 class="title">${movie.title}</h4>
 <p class="Category">Category :${movie.category}</p>
 <p class="Year" >Year:${movie.year}</p>
</div>
        </div> `
    )
    .join("");
};
show(movies);

options.addEventListener("click", (e) => {
  if (e.target.nodeName == "BUTTON") {
    let newMovie = movies.filter((movie) => {
      return movie.category.toLowerCase() === e.target.value.toLowerCase();
    });
    show(newMovie);
  }
});
