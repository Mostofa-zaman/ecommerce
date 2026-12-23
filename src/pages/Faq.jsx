import { useState } from "react";
import { Link } from "react-router";
import { FiChevronDown, FiHeadphones, FiSearch, FiTruck, FiX } from "react-icons/fi";
import BreadCrumb from "../components/commonComponent/BreadCrumb";
import Container from "../components/commonComponent/Container";

const categories = [
  "All",
  "Orders & Shipping",
  "Payments & Coupons",
  "Returns & Refunds",
  "Account & Wishlist",
];

const faqs = [
  {
    category: "Orders & Shipping",
    question: "How can I track my order?",
    answer: "Visit the Track Order page and enter the order ID and billing email from your confirmation. Tracking details are available after your order has shipped.",
  },
  {
    category: "Orders & Shipping",
    question: "When will my order arrive?",
    answer: "Estimated delivery information is shown during checkout and may vary by destination and item. You’ll receive an update when your order ships.",
  },
  {
    category: "Orders & Shipping",
    question: "Can I change or cancel my order?",
    answer: "Contact our support team as soon as possible with your order details. Changes may not be possible once an order has entered fulfillment.",
  },
  {
    category: "Orders & Shipping",
    question: "What should I do if my order is late or missing?",
    answer: "Check the latest tracking update first. If your order is still missing, contact support with your order ID so we can help investigate.",
  },
  {
    category: "Payments & Coupons",
    question: "Which payment methods can I use?",
    answer: "The payment methods available for your order are shown securely at checkout before you place it.",
  },
  {
    category: "Payments & Coupons",
    question: "How do I use a coupon code?",
    answer: "Enter your coupon code in the coupon field at checkout and apply it before completing your order. Any applicable discount will appear in your order total.",
  },
  {
    category: "Payments & Coupons",
    question: "Why isn’t my coupon code working?",
    answer: "Check that the code is entered correctly and that your items meet its terms. Some offers have expiration dates, minimum order amounts, or item exclusions.",
  },
  {
    category: "Returns & Refunds",
    question: "How do I return an item?",
    answer: "Contact support with your order ID and the item you’d like to return. We’ll help you with the next steps and any return requirements.",
  },
  {
    category: "Returns & Refunds",
    question: "When will I receive my refund?",
    answer: "After a return is received and reviewed, approved refunds are sent to the original payment method. Processing time can vary by payment provider.",
  },
  {
    category: "Returns & Refunds",
    question: "What if my item arrived damaged or incorrect?",
    answer: "Please contact support with your order details and a description of the issue. Photos can help us understand what happened and resolve it faster.",
  },
  {
    category: "Account & Wishlist",
    question: "Do I need an account to place an order?",
    answer: "Available checkout options are shown during checkout. Creating an account can make it easier to manage your details and view your orders.",
  },
  {
    category: "Account & Wishlist",
    question: "How do I save an item to my wishlist?",
    answer: "Use the wishlist control on a product to save it, then visit your Wishlist page to see your saved items.",
  },
  {
    category: "Account & Wishlist",
    question: "How can I update my account details?",
    answer: "Sign in and visit your account page to review the available account settings. Contact support if you need help accessing your account.",
  },
];

const Faq = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [expandedQuestions, setExpandedQuestions] = useState(() => new Set());

  const normalizedSearch = search.trim().toLowerCase();
  const visibleFaqs = faqs.filter((faq) => {
    const matchesCategory =
      activeCategory === "All" || faq.category === activeCategory;
    const matchesSearch =
      !normalizedSearch ||
      `${faq.question} ${faq.answer} ${faq.category}`
        .toLowerCase()
        .includes(normalizedSearch);
    return matchesCategory && matchesSearch;
  });

  const toggleQuestion = (question) => {
    setExpandedQuestions((current) => {
      const next = new Set(current);
      if (next.has(question)) {
        next.delete(question);
      } else {
        next.add(question);
      }
      return next;
    });
  };

  return (
    <>
      <BreadCrumb />
      <main>
        <Container>
          <section className="mx-auto max-w-4xl py-10 sm:py-14">
            <header className="text-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary_600">
                Help center
              </p>
              <h1 className="heading2 mt-2 text-gray_900">
                Frequently asked questions
              </h1>
              <p className="mx-auto mt-3 max-w-2xl leading-7 text-gray_600">
                Find quick answers about your orders, payments, returns, and
                account.
              </p>
            </header>

            <div className="relative mx-auto mt-8 max-w-2xl">
              <label className="sr-only" htmlFor="faq-search">
                Search frequently asked questions
              </label>
              <FiSearch
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray_500"
                size={20}
              />
              <input
                id="faq-search"
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search for answers..."
                className="w-full rounded border border-gray_200 bg-white py-3 pl-11 pr-12 text-gray_900 outline-none placeholder:text-gray_500 focus:border-primary_500"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded text-gray_500 hover:bg-gray_50 hover:text-gray_900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary_500"
                >
                  <FiX aria-hidden="true" size={18} />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="FAQ categories"
              className="mt-7 flex gap-2 overflow-x-auto pb-2"
            >
              {categories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary_500 ${
                      isActive
                        ? "border-primary_500 bg-primary_500 text-white"
                        : "border-gray_200 bg-white text-gray_700 hover:border-primary_500 hover:text-primary_600"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <section aria-label="Frequently asked questions" className="mt-4">
              {visibleFaqs.length ? (
                <div className="divide-y divide-gray_100 rounded border border-gray_100 bg-white">
                  {visibleFaqs.map((faq, index) => {
                    const isExpanded = expandedQuestions.has(faq.question);
                    const answerId = `faq-answer-${index}`;
                    return (
                      <article key={faq.question} className="px-5 sm:px-6">
                        <h2>
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            aria-controls={answerId}
                            onClick={() => toggleQuestion(faq.question)}
                            className="flex w-full items-center justify-between gap-5 py-5 text-left text-base font-semibold text-gray_900 hover:text-primary_600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary_500"
                          >
                            <span>{faq.question}</span>
                            <FiChevronDown
                              aria-hidden="true"
                              className={`shrink-0 text-gray_500 transition-transform ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                              size={20}
                            />
                          </button>
                        </h2>
                        <div
                          id={answerId}
                          hidden={!isExpanded}
                          className="pb-5 pr-8 leading-7 text-gray_600"
                        >
                          {faq.answer}
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded border border-gray_100 bg-gray_50 px-6 py-10 text-center">
                  <p className="font-semibold text-gray_900">
                    No matching questions
                  </p>
                  <p className="mt-2 text-sm text-gray_600">
                    Try another search or choose a different category.
                  </p>
                </div>
              )}
            </section>

            <section className="mt-10 flex flex-col items-center justify-between gap-5 rounded bg-gray_50 p-6 sm:flex-row sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-primary_500">
                  <FiHeadphones aria-hidden="true" size={22} />
                </span>
                <div>
                  <h2 className="text-lg font-semibold text-gray_900">
                    Still need help?
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-gray_600">
                    Our support team is ready to help with your order.
                  </p>
                </div>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Link
                  to="/track-order"
                  className="inline-flex items-center justify-center gap-2 rounded border border-gray_200 bg-white px-4 py-3 text-sm font-semibold text-gray_800 hover:border-primary_500 hover:text-primary_600"
                >
                  <FiTruck aria-hidden="true" size={18} />
                  Track order
                </Link>
                <Link
                  to="/info/contact"
                  className="inline-flex items-center justify-center gap-2 rounded bg-primary_500 px-4 py-3 text-sm font-semibold text-white hover:bg-primary_600"
                >
                  <FiHeadphones aria-hidden="true" size={18} />
                  Contact support
                </Link>
              </div>
            </section>
          </section>
        </Container>
      </main>
    </>
  );
};

export default Faq;
