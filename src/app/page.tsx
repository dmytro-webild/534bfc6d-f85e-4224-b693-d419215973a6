"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="small"
        sizing="mediumSizeLargeTitles"
        background="noiseDiagonalGradient"
        cardStyle="gradient-bordered"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Products",
          id: "#products",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="EdgeCraft"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "gradient-bars",
      }}
      title="Precision in Every Slice"
      description="Discover the art of culinary excellence. EdgeCraft blades are forged for those who demand professional-grade performance in their kitchen."
      buttons={[
        {
          text: "Shop Now",
          href: "#products",
        },
        {
          text: "Our Story",
          href: "#about",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/view-cutlery-arrangement_23-2149491467.jpg"
      imageAlt="luxury chef knife detail"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="The Legacy of Forging"
      description="We blend century-old blacksmithing traditions with cutting-edge metallurgy. Every blade goes through a rigorous tempering process, ensuring unmatched durability and edge retention."
      bulletPoints={[
        {
          title: "Premium Material",
          description: "High-carbon Damascus steel.",
        },
        {
          title: "Expert Craftsmanship",
          description: "Hand-forged by master smiths.",
        },
        {
          title: "Ergonomic Balance",
          description: "Perfectly weighted for comfort.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/jewelry-maker-working-alone-atelier_23-2149025957.jpg"
      imageAlt="knifemaker forging blade"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          name: "Chef's Blade",
          price: "$189",
          variant: "Multi-purpose",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-delicious-cheesecake-with-strawberry-chocolate-plate-bowl_140725-105625.jpg",
        },
        {
          id: "2",
          name: "Paring Knife",
          price: "$89",
          variant: "Precision",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-soft-cakes-wooden-board-cut-lemons-with-leaves-green-striped-towel_140725-86658.jpg",
        },
        {
          id: "3",
          name: "Bread Knife",
          price: "$129",
          variant: "Serrated",
          imageSrc: "http://img.b2bpic.net/free-photo/hand-cutting-bread-loaf-with-knife_23-2148361881.jpg",
        },
        {
          id: "4",
          name: "Boning Knife",
          price: "$119",
          variant: "Expert",
          imageSrc: "http://img.b2bpic.net/free-photo/cooking-cherry-dessert_23-2147640821.jpg",
        },
        {
          id: "5",
          name: "Utility Knife",
          price: "$99",
          variant: "Everyday",
          imageSrc: "http://img.b2bpic.net/free-photo/chef-holding-prepared-dish-serving-restaurant_23-2147863779.jpg",
        },
        {
          id: "6",
          name: "Santoku Knife",
          price: "$159",
          variant: "Japanese",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-dining-tables-without-food_23-2150157795.jpg",
        },
      ]}
      title="Signature Blade Series"
      description="From delicate peeling to robust chopping, our collection covers every culinary need with professional precision."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Our Impact"
      tag="Excellence Statistics"
      metrics={[
        {
          id: "m1",
          value: "10,000+",
          description: "Professional chefs served",
        },
        {
          id: "m2",
          value: "50,000+",
          description: "Blades forged",
        },
        {
          id: "m3",
          value: "4.9",
          description: "Average user rating",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          role: "Executive Chef",
          company: "Le Bistro",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/old-lady-wearing-chef-apron-bonete-home-kitchen-with-flour-table-baking-looking-camera-smile-retired-elderly-baker-preparing-bakery-ingredients-cook-homemade-bread-cakes_482257-14387.jpg",
        },
        {
          id: "2",
          name: "Michael Chen",
          role: "Home Chef",
          company: "Home Kitchen",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-cheerful-caucasian-woman-showing-thumbs-up-approval-smiling-pleased-like-praise-s_1258-146590.jpg",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          role: "Head Chef",
          company: "Salt & Pepper",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-young-female-cook-white-cook-suit-holding-big-silver-spoon-white-wall_140725-59195.jpg",
        },
        {
          id: "4",
          name: "David Kim",
          role: "Blogger",
          company: "Taste Life",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-strong-confident-black-model-khaki-thin-coat-isolated-white_633478-1222.jpg",
        },
        {
          id: "5",
          name: "Ana Silva",
          role: "Instructor",
          company: "Culina Academy",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/frowning-adult-male-cook-wearing-chef-uniform-glasses-holding-looking-inside-pot-isolated-purple-wall_141793-120284.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "98%",
          label: "Retention",
        },
        {
          value: "24h",
          label: "Response",
        },
        {
          value: "100%",
          label: "Guarantee",
        },
      ]}
      title="Trusted by Experts"
      description="Our knives are the backbone of kitchens worldwide, from bustling commercial spaces to inspired home tables."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "How do I maintain my knife?",
          content: "Keep it clean, dry, and sharpen regularly with a whetstone.",
        },
        {
          id: "q2",
          title: "Do you offer warranty?",
          content: "Lifetime warranty against forging defects.",
        },
        {
          id: "q3",
          title: "Can I put them in the dishwasher?",
          content: "Absolutely not; hand wash to preserve the edge.",
        },
      ]}
      sideTitle="Common Questions"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Michelin Guides",
        "The Daily Kitchen",
        "Culinary World",
        "Chef's Best",
        "Gastronomy Monthly",
        "Professional Kitchens",
        "Global Food Awards",
      ]}
      title="Industry Recognized"
      description="Our commitment to quality has been acknowledged by the finest organizations in the industry."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Stay Updated"
      title="Join the EdgeCraft Insider"
      description="Sign up for exclusive offers, sharpening tips, and early access to new collections."
      imageSrc="http://img.b2bpic.net/free-photo/elevated-view-beige-orange-cardboard-papers-corner-grey-background_23-2147878482.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="EdgeCraft"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
