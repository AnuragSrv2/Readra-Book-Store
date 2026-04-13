import logo from "./image.jpeg";
import hero_img from "./hero_img.png";
import cart_icon from "./cart_icon.png";
import bin_icon from "./bin_icon.png";
import dropdown_icon from "./dropdown_icon.png";
import exchange_icon from "./exchange_icon.png";
import profile_icon from "./profile_icon.png";
import quality_icon from "./quality_icon.png";
import search_icon from "./search_icon.png";
import star_dull_icon from "./star_dull_icon.png";
import star_icon from "./star_icon.png";
import support_img from "./support_img.png";
import menu_icon from "./menu_icon.png";
import about_img from "./about_img.png";
import contact_img from "./contact_img.png";
import razorpay_logo from "./razorpay_logo.png";
import stripe_logo from "./stripe_logo.png";
import cross_icon from "./cross_icon.png";

export const assets = {
  logo,
  hero_img,
  cart_icon,
  dropdown_icon,
  exchange_icon,
  profile_icon,
  quality_icon,
  search_icon,
  star_dull_icon,
  star_icon,
  bin_icon,
  support_img,
  menu_icon,
  about_img,
  contact_img,
  razorpay_logo,
  stripe_logo,
  cross_icon,
};

const createBookCover = (title, author, primary, accent) => {
  const lines = title.split(" ");
  const titleLines = lines
    .slice(0, 4)
    .map(
      (line, index) =>
        `<text x="38" y="${160 + index * 44}" font-size="34" font-weight="700" fill="#ffffff">${line}</text>`
    )
    .join("");

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="900" viewBox="0 0 600 900">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${primary}" />
          <stop offset="100%" stop-color="${accent}" />
        </linearGradient>
      </defs>
      <rect width="600" height="900" rx="36" fill="url(#bg)" />
      <rect x="34" y="34" width="532" height="832" rx="28" fill="none" stroke="rgba(255,255,255,0.42)" stroke-width="4" />
      <circle cx="468" cy="142" r="78" fill="rgba(255,255,255,0.12)" />
      <path d="M62 712 C162 622 314 620 520 736" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="18" />
      <text x="38" y="98" font-size="18" letter-spacing="8" fill="#fdfdfd">ONLINE BOOKSTORE</text>
      ${titleLines}
      <text x="38" y="792" font-size="24" fill="#f3f4f6">by ${author}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export const products = [
  {
    _id: "book001",
    name: "The Silent Library",
    description:
      "A literary mystery set inside an old city library where every locked shelf hides a different family secret.",
    price: 18,
    image: [createBookCover("The Silent Library", "A. Mehra", "#1d3557", "#457b9d")],
    category: "Fiction",
    subCategory: "Mystery",
    sizes: ["Paperback", "Hardcover"],
    date: 1716634345448,
    bestseller: true,
  },
  {
    _id: "book002",
    name: "Midnight in Kolkata",
    description:
      "A fast-moving thriller following a journalist who uncovers a conspiracy in the final hours of a monsoon night.",
    price: 22,
    image: [createBookCover("Midnight in Kolkata", "R. Sen", "#2b2d42", "#8d99ae")],
    category: "Fiction",
    subCategory: "Thriller",
    sizes: ["Paperback", "Hardcover"],
    date: 1716621345448,
    bestseller: true,
  },
  {
    _id: "book003",
    name: "Atomic Focus",
    description:
      "A practical guide to building deep work habits, protecting attention, and finishing what matters every day.",
    price: 16,
    image: [createBookCover("Atomic Focus", "N. Kapoor", "#264653", "#2a9d8f")],
    category: "Non-Fiction",
    subCategory: "Self Help",
    sizes: ["Paperback", "Hardcover"],
    date: 1716234545448,
    bestseller: true,
  },
  {
    _id: "book004",
    name: "The Mango Orchard",
    description:
      "A warm coming-of-age novel about three siblings, one summer vacation, and the stories rooted in their village home.",
    price: 19,
    image: [createBookCover("The Mango Orchard", "P. Iyer", "#606c38", "#bc6c25")],
    category: "Fiction",
    subCategory: "Drama",
    sizes: ["Paperback", "Hardcover"],
    date: 1716621345448,
    bestseller: true,
  },
  {
    _id: "book005",
    name: "Code and Chai",
    description:
      "An easy-to-read introduction to programming concepts told through practical examples and startup stories.",
    price: 21,
    image: [createBookCover("Code and Chai", "V. Rao", "#3a0ca3", "#f72585")],
    category: "Technology",
    subCategory: "Programming",
    sizes: ["Paperback", "Hardcover"],
    date: 1716622345448,
    bestseller: true,
  },
  {
    _id: "book006",
    name: "Little Stars Big Dreams",
    description:
      "A colorful picture-book style story that encourages children to stay curious, kind, and brave.",
    price: 14,
    image: [createBookCover("Little Stars Big Dreams", "S. Nair", "#ff6b6b", "#feca57")],
    category: "Kids",
    subCategory: "Illustrated",
    sizes: ["Board Book", "Paperback"],
    date: 1716623423448,
    bestseller: true,
  },
  {
    _id: "book007",
    name: "The Startup Ledger",
    description:
      "A founder-friendly book on finance basics, pricing, and sustainable business growth for small teams.",
    price: 24,
    image: [createBookCover("The Startup Ledger", "K. Gupta", "#003049", "#d62828")],
    category: "Business",
    subCategory: "Entrepreneurship",
    sizes: ["Paperback", "Hardcover"],
    date: 1716621542448,
    bestseller: false,
  },
  {
    _id: "book008",
    name: "River of Fireflies",
    description:
      "A lyrical novel about memory, migration, and the people we carry with us across decades.",
    price: 20,
    image: [createBookCover("River of Fireflies", "M. Das", "#0f4c5c", "#e36414")],
    category: "Fiction",
    subCategory: "Literary",
    sizes: ["Paperback", "Hardcover"],
    date: 1716622345448,
    bestseller: false,
  },
  {
    _id: "book009",
    name: "Designing Calm",
    description:
      "A thoughtful interior and lifestyle guide to creating restful homes through light, color, and routine.",
    price: 26,
    image: [createBookCover("Designing Calm", "I. Thomas", "#6d597a", "#b56576")],
    category: "Lifestyle",
    subCategory: "Design",
    sizes: ["Paperback", "Hardcover"],
    date: 1716621235448,
    bestseller: false,
  },
  {
    _id: "book010",
    name: "The Last Train North",
    description:
      "A historical adventure about friendship, survival, and a dangerous journey across a changing country.",
    price: 23,
    image: [createBookCover("The Last Train North", "D. Roy", "#14213d", "#fca311")],
    category: "Fiction",
    subCategory: "Historical",
    sizes: ["Paperback", "Hardcover"],
    date: 1716622235448,
    bestseller: false,
  },
];
