import { useEffect, useState } from "react";
import '/src/styles/learn.css';

const featured = [
  {
    id: "ingredients",
    title: "Skincare Ingredients",
    description:
      "Understand ingredients like Hyaluronic Acid, Niacinamide, and Salicylic Acid.",
  },
  {
    id: "basics",
    title: "Skincare Basics",
    description:
      "Learn about cleansing, moisturizing, sunscreen, and daily skincare routines.",
  },
  {
    id: "types",
    title: "Know Your Skin Type",
    description:
      "Explore normal, dry, oily, and combination skin characteristics.",
  },
  {
    id: "habits",
    title: "Healthy Skin Habits",
    description:
      "Discover everyday habits that support healthy-looking skin.",
  },
];

const guides = [
  {
    id: "basics",
    title: "Skincare Basics",
    description: "Build a simple routine around three everyday steps.",
    articles: [
      [
        "Cleansing",
        "Use a gentle cleanser and lukewarm water to remove sweat, makeup, and sunscreen. Pat your skin dry with a soft towel.",
      ],
      [
        "Moisturizing",
        "Apply moisturizer while your skin is slightly damp. A richer cream can suit dry skin, while a lightweight lotion can feel more comfortable on oily areas.",
      ],
      [
        "Sunscreen",
        "Use broad-spectrum SPF 30 or higher on exposed skin. Reapply at least every two hours outdoors and after swimming or sweating, following the label.",
      ],
    ],
  },
  {
    id: "ingredients",
    title: "Ingredients Guide",
    description: "Get to know the ingredients you see on skincare labels.",
    articles: [
      [
        "Niacinamide",
        "This form of vitamin B3 can support the skin barrier and improve the appearance of uneven tone.",
      ],
      [
        "Retinol",
        "This form of vitamin A is used for fine lines and uneven texture. Start slowly to limit irritation. Avoid retinoids during pregnancy.",
      ],
      [
        "Vitamin C",
        "Topical vitamin C is an antioxidant that can help improve the appearance of uneven tone. In a morning routine, follow it with sunscreen.",
      ],
      [
        "Hyaluronic Acid",
        "Hyaluronic acid attracts water. Apply it to slightly damp skin and follow with moisturizer if your skin feels dry.",
      ],
      [
        "Salicylic Acid",
        "This exfoliating ingredient can help clear clogged pores and reduce blackheads. Follow the product label and reduce use if irritation develops.",
      ],
    ],
  },
  {
    id: "types",
    title: "Skin Types",
    description: "Notice how your skin feels throughout the day.",
    articles: [
      [
        "Dry",
        "Dry skin may feel tight, rough, or flaky. A gentle cleanser and a cream with glycerin or ceramides can help.",
      ],
      [
        "Oily",
        "Oily skin tends to look shiny across much of the face. Try a lightweight, non-comedogenic moisturizer.",
      ],
      [
        "Normal",
        "Normal skin generally feels comfortable, with little persistent dryness or shine. A simple routine can maintain that balance.",
      ],
      [
        "Combination",
        "Combination skin often has an oily forehead, nose, and chin with drier cheeks. Apply a richer moisturizer where you need it.",
      ],
    ],
  },
  {
    id: "concerns",
    title: "Skin Concerns",
    description: "Learn about common changes in your skin.",
    articles: [
      [
        "Acne",
        "Clogged pores can lead to blackheads, whiteheads, and inflamed pimples. Avoid picking or scrubbing. A dermatologist can help with painful, persistent, or scarring acne.",
      ],
      [
        "Pigmentation",
        "Dark marks can linger after acne or irritation. Daily sunscreen helps keep marks from getting darker while they fade.",
      ],
      [
        "Redness",
        "Irritation, sun exposure, and conditions such as rosacea can cause redness. Try gentle, fragrance-free products and seek medical advice if redness persists or is painful.",
      ],
    ],
  },
  {
    id: "habits",
    title: "Daily Tips",
    description: "Make your routine easier to follow every day.",
    articles: [
      [
        "Keep your routine simple",
        "In the morning, moisturize and use sunscreen. In the evening, gently remove makeup and sunscreen, then moisturize.",
      ],
      [
        "Try one new product at a time",
        "Test a new product on a small patch of skin before using it broadly. Adding products one at a time helps you identify what causes irritation.",
      ],
      [
        "Take care after exercise",
        "Rinse or gently cleanse after sweating, pat dry, and reapply sunscreen if you are heading outdoors.",
      ],
    ],
  },
  {
    id: "myths",
    title: "Myths vs Facts",
    description: "Check the facts behind common skincare advice.",
    articles: [
      [
        "“Oily skin should skip moisturizer.”",
        "Oily skin can still benefit from hydration. A lightweight moisturizer can help if your skin feels tight or dry.",
      ],
      [
        "“Sunscreen is only for sunny days.”",
        "UV rays can reach your skin on cloudy days too. Use sun protection when spending time outdoors.",
      ],
      [
        "“Tingling means a product is working.”",
        "Stinging or burning may signal irritation. Stop using a product if it causes persistent discomfort.",
      ],
    ],
  },
];

export function LearnExplore({
  learnPath = "/learn",
  Heading = "h2",
}) {
  return (
    <section
      className="dn-learn dn-learn--explore"
      id="learn-explore"
      aria-labelledby="learn-explore-title"
    >
      <div className="dn-learn__container">
        <header className="dn-learn__intro">
          <p className="dn-learn__eyebrow">Learn &amp; Explore</p>
          <Heading id="learn-explore-title" className="dn-learn__title">
            Learn More About <em>Your Skin</em>
          </Heading>
          <p className="dn-learn__subtitle">
            Explore skincare knowledge, understand ingredients, and discover
            simple ways to care for your skin.
          </p>
        </header>

        <div className="dn-learn__cards">
          {featured.map(({ id, title, description }) => (
            <a
              className="dn-learn__card"
              key={id}
              href={`${learnPath}#${id}`}
            >
              <img src={`/photos/${id}.jpg`} alt="" loading="lazy" />
              <div className="dn-learn__card-copy">
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="dn-learn__card-arrow" aria-hidden="true" />
              </div>
            </a>
          ))}
        </div>

        <div className="dn-learn__action">
          <a className="dn-learn__button" href={learnPath}>
            Explore All Articles <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default function LearnPage({ homePath = "/#learn-explore" }) {
  const [activeCategory, setActiveCategory] = useState("");

  useEffect(() => {
    function syncCategory() {
      const category = window.location.hash.slice(1);
      setActiveCategory(category);

      if (guides.some(({ id }) => id === category)) {
        document.getElementById(category)?.scrollIntoView();
      }
    }

    syncCategory();
    window.addEventListener("hashchange", syncCategory);
    return () => window.removeEventListener("hashchange", syncCategory);
  }, []);

  return (
    <section
      className="dn-learn dn-learn--library"
      aria-labelledby="learn-library-title"
    >
      <div className="dn-learn__container">
        <a className="dn-learn__back" href={homePath}>
          <span aria-hidden="true">←</span> Back to Learn &amp; Explore
        </a>

        <header className="dn-learn__intro">
          <p className="dn-learn__eyebrow">Learn &amp; Explore</p>
          <h1 id="learn-library-title" className="dn-learn__title">
            Skincare <em>Article Library</em>
          </h1>
          <p className="dn-learn__subtitle">
            Find answers about your skin, from the basics of a daily routine
            to the ingredients in your products.
          </p>
        </header>

        <div className="dn-learn__topics" role="group" aria-label="Jump to a category">
          {guides.map(({ id, title }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={activeCategory === id ? "location" : undefined}
            >
              {title}
            </a>
          ))}
        </div>

        <div className="dn-learn__guides">
          {guides.map(({ id, title, description, articles }) => (
            <section
              className="dn-learn__guide"
              key={id}
              id={id}
              data-active={activeCategory === id}
              aria-labelledby={`learn-heading-${id}`}
            >
              <h2 id={`learn-heading-${id}`}>{title}</h2>
              <p>{description}</p>

              {articles.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}