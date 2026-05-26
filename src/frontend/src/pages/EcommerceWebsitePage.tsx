import {
  BarChart3,
  ClipboardList,
  CreditCard,
  Package,
  Search,
  ShoppingCart,
  Smartphone,
  Truck,
} from "lucide-react";
import { useEffect } from "react";
import BreadcrumbNav from "../components/BreadcrumbNav";
import {
  BenefitCards,
  IndustryCards,
  ProcessTimeline,
  ServiceCTA,
  ServiceFAQ,
  ServiceHero,
  ServiceWhatIs,
  TestimonialCards,
  WEB_THEME,
  WhatWeDoCards,
  WhyChooseUs,
} from "../components/ServicePageComponents";

const whatWeDoItems = [
  {
    icon: <Package className="h-6 w-6" />,
    title: "Product Catalog Setup",
    description:
      "Organized product listings with categories, filters, images, and detailed descriptions.",
    link: "/contact-us",
  },
  {
    icon: <CreditCard className="h-6 w-6" />,
    title: "Payment Gateway Integration",
    description:
      "Secure integration with Razorpay, PayU, UPI, and other popular Indian payment methods.",
    link: "/contact-us",
  },
  {
    icon: <ShoppingCart className="h-6 w-6" />,
    title: "Shopping Cart Design",
    description:
      "Intuitive cart and checkout flow that minimizes abandonment and maximizes conversions.",
    link: "/contact-us",
  },
  {
    icon: <ClipboardList className="h-6 w-6" />,
    title: "Order Management",
    description:
      "Complete order tracking, inventory management, and customer notification systems.",
    link: "/contact-us",
  },
  {
    icon: <Smartphone className="h-6 w-6" />,
    title: "Mobile Commerce",
    description:
      "Touch-optimized shopping experience for the growing mobile-first buyer audience.",
    link: "/contact-us",
  },
  {
    icon: <Search className="h-6 w-6" />,
    title: "SEO-Optimized Store",
    description:
      "Product pages optimized for Google rankings to attract organic buyers without paid ads.",
    link: "/contact-us",
  },
];

const ecommerceBenefits = [
  {
    icon: ShoppingCart,
    title: "Sell 24/7",
    description:
      "Your online store never closes. Generate sales around the clock without physical presence.",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description:
      "Multiple trusted payment options with SSL security and fraud protection.",
  },
  {
    icon: Package,
    title: "Easy Management",
    description:
      "Add, edit, and organize products with a user-friendly admin dashboard.",
  },
  {
    icon: Smartphone,
    title: "Mobile Shopping",
    description:
      "Capture smartphone-first buyers with a seamless mobile shopping experience.",
  },
  {
    icon: Search,
    title: "Organic Traffic",
    description:
      "SEO-optimized product pages that rank on Google and attract free traffic.",
  },
  {
    icon: Truck,
    title: "Nationwide Reach",
    description:
      "Sell across Andhra Pradesh, Telangana, and all of India from one platform.",
  },
];

const ecommerceWhyUs = [
  {
    icon: ShoppingCart,
    title: "Conversion Focused",
    description:
      "Stores designed to minimize cart abandonment and maximize completed purchases.",
  },
  {
    icon: CreditCard,
    title: "Secure Checkout",
    description:
      "Industry-standard security with trusted payment gateway integrations.",
  },
  {
    icon: Package,
    title: "Scalable Catalog",
    description:
      "From 10 products to 10,000, our stores grow with your inventory needs.",
  },
  {
    icon: Smartphone,
    title: "Mobile First",
    description:
      "Optimized for the majority of Indian shoppers who browse and buy on mobile.",
  },
  {
    icon: Search,
    title: "Product SEO",
    description:
      "Every product page is optimized for search engines to drive organic sales.",
  },
  {
    icon: BarChart3,
    title: "Sales Analytics",
    description:
      "Track revenue, best-selling products, and customer behavior with detailed reports.",
  },
];

const ecommerceTestimonials = [
  {
    name: "Priya Sharma",
    position: "Owner, Trendy Boutique Hyderabad",
    quote:
      "Our online store launched within 3 weeks and we started getting orders from day one. The payment integration is seamless.",
    rating: 5,
  },
  {
    name: "Suresh Reddy",
    position: "Founder, Organic Foods Guntur",
    quote:
      "The e-commerce website helped us reach customers across Andhra Pradesh. Sales have doubled since launch.",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    position: "Director, Home Essentials Store",
    quote:
      "Professional design, fast loading, and easy product management. Our customers love the shopping experience.",
    rating: 5,
  },
];

const ecommerceFAQ = [
  {
    q: "How much does an e-commerce website cost?",
    a: "E-commerce website pricing depends on the number of products, features required, and payment integrations. Contact us for a customized quote based on your specific needs.",
  },
  {
    q: "Which payment gateways do you integrate?",
    a: "We integrate Razorpay, PayU, UPI, credit/debit cards, net banking, and popular wallets. All transactions are secured with SSL encryption.",
  },
  {
    q: "Can I manage products myself?",
    a: "Yes, we provide a user-friendly admin dashboard where you can add, edit, categorize, and manage products, inventory, and orders without technical knowledge.",
  },
  {
    q: "Will my store work on mobile phones?",
    a: "Absolutely. All our e-commerce stores are built with a mobile-first approach, ensuring a smooth shopping experience on smartphones and tablets.",
  },
  {
    q: "How long does it take to build an e-commerce store?",
    a: "A standard e-commerce store takes 15–30 days depending on product count, custom features, and content readiness. We keep you updated throughout the process.",
  },
];

export default function EcommerceWebsitePage() {
  useEffect(() => {
    document.title =
      "E-commerce Website Development | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional e-commerce website development in Hyderabad and Guntur. Secure payments, product management, and SEO-optimized online stores. Get a free quote.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <BreadcrumbNav
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Website Design", href: "/website-design" },
              { label: "E-commerce Website Development" },
            ]}
          />
        </div>
      </div>

      <ServiceHero
        title="E-commerce Website Development"
        subtitle="E-commerce Store"
        description="Sell online 24/7 with a secure, fast, and SEO-optimized e-commerce store built for your business in Hyderabad and Guntur."
        theme={WEB_THEME}
      />

      <ServiceWhatIs
        heading="What Is E-commerce Website Development?"
        paragraphs={[
          "E-commerce website development involves building online stores that allow businesses to sell products and services directly to customers over the internet. A well-built e-commerce platform includes product catalogs, secure payment processing, inventory management, and order tracking.",
          "At Sri Vasundhara Solutions, we create feature-rich e-commerce websites for retailers, boutiques, and product businesses. Our stores are designed for conversion, with intuitive navigation, fast checkout, and trust signals that reduce cart abandonment.",
        ]}
        bullets={[
          {
            icon: <ShoppingCart className="h-6 w-6" />,
            title: "Online Sales",
            text: "Sell products 24/7 without the limitations of a physical store.",
          },
          {
            icon: <CreditCard className="h-6 w-6" />,
            title: "Secure Payments",
            text: "Multiple trusted payment options with end-to-end encryption.",
          },
          {
            icon: <Smartphone className="h-6 w-6" />,
            title: "Mobile Shopping",
            text: "Capture the growing mobile-first buyer audience in India.",
          },
          {
            icon: <Search className="h-6 w-6" />,
            title: "Product SEO",
            text: "Rank product pages on Google and attract organic buyers.",
          },
        ]}
        theme={WEB_THEME}
      />

      <IndustryCards theme={WEB_THEME} />

      <BenefitCards theme={WEB_THEME} benefits={ecommerceBenefits} />

      <ProcessTimeline theme={WEB_THEME} />

      <WhatWeDoCards
        heading="What We Do"
        items={whatWeDoItems}
        theme={WEB_THEME}
      />

      <WhyChooseUs theme={WEB_THEME} items={ecommerceWhyUs} />

      <TestimonialCards testimonials={ecommerceTestimonials} />

      <ServiceFAQ heading="Frequently Asked Questions" items={ecommerceFAQ} />

      <ServiceCTA
        heading="Ready To Launch Your Online Store?"
        subtext="Get a free consultation and start selling to customers across India."
      />
    </div>
  );
}
