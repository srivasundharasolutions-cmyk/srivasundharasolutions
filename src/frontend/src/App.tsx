import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import Layout from "./components/Layout";
import AboutPage from "./pages/AboutPage";
import AffiliateMarketingPage from "./pages/AffiliateMarketingPage";
import BannerDesignPage from "./pages/BannerDesignPage";
import BlogPage from "./pages/BlogPage";
import BrandIdentityPage from "./pages/BrandIdentityPage";
import BrochureDesignPage from "./pages/BrochureDesignPage";
import BusinessWebsitePage from "./pages/BusinessWebsitePage";
import CareersPage from "./pages/CareersPage";
import ContactPage from "./pages/ContactPage";
import ContentMarketingPage from "./pages/ContentMarketingPage";
import DigitalMarketingStrategiesPage from "./pages/DigitalMarketingStrategiesPage";
import DisplayAdsPage from "./pages/DisplayAdsPage";
import EcommerceSeoPage from "./pages/EcommerceSeoPage";
import EcommerceWebsitePage from "./pages/EcommerceWebsitePage";
import EmailMarketingPage from "./pages/EmailMarketingPage";
import FacebookMarketingPage from "./pages/FacebookMarketingPage";
import GmbOptimizationPage from "./pages/GmbOptimizationPage";
import GoogleAdsGuidePage from "./pages/GoogleAdsGuidePage";
import GoogleAdsPage from "./pages/GoogleAdsPage";
import GraphicDesignPage from "./pages/GraphicDesignPage";
import GuestPostingPage from "./pages/GuestPostingPage";
import HomePage from "./pages/HomePage";
import InfluencerMarketingPage from "./pages/InfluencerMarketingPage";
import InstagramMarketingPage from "./pages/InstagramMarketingPage";
import KeywordResearchPage from "./pages/KeywordResearchPage";
import LandingPageDesignPage from "./pages/LandingPageDesignPage";
import LeadGenerationPage from "./pages/LeadGenerationPage";
import LinkBuildingPage from "./pages/LinkBuildingPage";
import LinkedInAdsPage from "./pages/LinkedInAdsPage";
import LinkedInMarketingPage from "./pages/LinkedInMarketingPage";
import LocalSeoGuidePage from "./pages/LocalSeoGuidePage";
import LocalSeoPage from "./pages/LocalSeoPage";
import LogoDesignPage from "./pages/LogoDesignPage";
import MobileAdvertisingPage from "./pages/MobileAdvertisingPage";
import MotionGraphicsPage from "./pages/MotionGraphicsPage";
import OffPageSeoPage from "./pages/OffPageSeoPage";
import OnPageSeoPage from "./pages/OnPageSeoPage";
import OnlineReputationPage from "./pages/OnlineReputationPage";
import PinterestMarketingPage from "./pages/PinterestMarketingPage";
import PricingPage from "./pages/PricingPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import ReelsMarketingPage from "./pages/ReelsMarketingPage";
import RetargetingAdsPage from "./pages/RetargetingAdsPage";
import SearchAdsPage from "./pages/SearchAdsPage";
import SeoAuditPage from "./pages/SeoAuditPage";
import SeoServicesPage from "./pages/SeoServicesPage";
import ServicesPage from "./pages/ServicesPage";
import SocialMediaBrandingPage from "./pages/SocialMediaBrandingPage";
import SocialMediaCreativesPage from "./pages/SocialMediaCreativesPage";
import SocialMediaManagementPage from "./pages/SocialMediaManagementPage";
import SocialMediaPage from "./pages/SocialMediaPage";
import SocialMediaTipsPage from "./pages/SocialMediaTipsPage";
import SpeedOptimizationPage from "./pages/SpeedOptimizationPage";
import TechnicalSeoPage from "./pages/TechnicalSeoPage";
import TermsConditionsPage from "./pages/TermsConditionsPage";
import TwitterMarketingPage from "./pages/TwitterMarketingPage";
import UiUxDesignPage from "./pages/UiUxDesignPage";
import VideoEditingPage from "./pages/VideoEditingPage";
import WebsiteDesignPage from "./pages/WebsiteDesignPage";
import WebsiteMaintenancePage from "./pages/WebsiteMaintenancePage";
import WebsiteRedesignPage from "./pages/WebsiteRedesignPage";
import WhatIsSeoPage from "./pages/WhatIsSeoPage";
import WhatsAppMarketingPage from "./pages/WhatsAppMarketingPage";
import WordPressDevelopmentPage from "./pages/WordPressDevelopmentPage";
import YoutubeAdsPage from "./pages/YoutubeAdsPage";

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about-us",
  component: AboutPage,
});
const servicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services",
  component: ServicesPage,
});
const seoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/seo-services",
  component: SeoServicesPage,
});
const googleAdsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/google-ads-services",
  component: GoogleAdsPage,
});
const socialMediaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/social-media-marketing",
  component: SocialMediaPage,
});
const websiteDesignRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/website-design",
  component: WebsiteDesignPage,
});
const localSeoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/local-seo-services",
  component: LocalSeoPage,
});
const leadGenerationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/lead-generation",
  component: LeadGenerationPage,
});
const onPageSeoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/on-page-seo",
  component: OnPageSeoPage,
});
const offPageSeoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/off-page-seo",
  component: OffPageSeoPage,
});
const technicalSeoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/technical-seo",
  component: TechnicalSeoPage,
});
const searchAdsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/search-ads",
  component: SearchAdsPage,
});
const displayAdsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/display-ads",
  component: DisplayAdsPage,
});
const youtubeAdsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/youtube-ads",
  component: YoutubeAdsPage,
});
const businessWebsiteRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/business-website-design",
  component: BusinessWebsitePage,
});
const ecommerceWebsiteRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/ecommerce-website-design",
  component: EcommerceWebsitePage,
});
const facebookMarketingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/facebook-marketing",
  component: FacebookMarketingPage,
});
const instagramMarketingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/instagram-marketing",
  component: InstagramMarketingPage,
});
const privacyPolicyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/privacy-policy",
  component: PrivacyPolicyPage,
});
const termsConditionsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/terms-and-conditions",
  component: TermsConditionsPage,
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact-us",
  component: ContactPage,
});
const blogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog",
  component: BlogPage,
});
const whatIsSeoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/what-is-seo",
  component: WhatIsSeoPage,
});
const googleAdsGuideRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/google-ads-guide",
  component: GoogleAdsGuidePage,
});
const socialMediaTipsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/social-media-tips",
  component: SocialMediaTipsPage,
});
const localSeoGuideRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/local-seo-guide",
  component: LocalSeoGuidePage,
});
const digitalMarketingStrategiesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/digital-marketing-strategies",
  component: DigitalMarketingStrategiesPage,
});

const pricingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/pricing",
  component: PricingPage,
});
const careersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/careers",
  component: CareersPage,
});

const contentMarketingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/content-marketing",
  component: ContentMarketingPage,
});
const emailMarketingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/email-marketing",
  component: EmailMarketingPage,
});
const whatsappMarketingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/whatsapp-marketing",
  component: WhatsAppMarketingPage,
});
const influencerMarketingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/influencer-marketing",
  component: InfluencerMarketingPage,
});
const affiliateMarketingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/affiliate-marketing",
  component: AffiliateMarketingPage,
});
const onlineReputationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/online-reputation-management",
  component: OnlineReputationPage,
});
const linkedInAdsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/linkedin-ads",
  component: LinkedInAdsPage,
});
const retargetingAdsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/retargeting-ads",
  component: RetargetingAdsPage,
});
const mobileAdvertisingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/mobile-advertising",
  component: MobileAdvertisingPage,
});
const ecommerceSeoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/ecommerce-seo",
  component: EcommerceSeoPage,
});
const seoAuditRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/seo-audit",
  component: SeoAuditPage,
});
const keywordResearchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/keyword-research",
  component: KeywordResearchPage,
});
const linkBuildingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/link-building",
  component: LinkBuildingPage,
});
const guestPostingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/guest-posting",
  component: GuestPostingPage,
});
const gmbOptimizationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/gmb-optimization",
  component: GmbOptimizationPage,
});
const linkedInMarketingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/linkedin-marketing",
  component: LinkedInMarketingPage,
});
const twitterMarketingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/twitter-marketing",
  component: TwitterMarketingPage,
});
const pinterestMarketingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/pinterest-marketing",
  component: PinterestMarketingPage,
});
const socialMediaManagementRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/social-media-management",
  component: SocialMediaManagementPage,
});
const socialMediaBrandingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/social-media-branding",
  component: SocialMediaBrandingPage,
});
const reelsMarketingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/reels-marketing",
  component: ReelsMarketingPage,
});
const wordPressDevRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/wordpress-development",
  component: WordPressDevelopmentPage,
});
const landingPageDesignRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/landing-page-design",
  component: LandingPageDesignPage,
});
const websiteMaintenanceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/website-maintenance",
  component: WebsiteMaintenancePage,
});
const uiUxDesignRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/ui-ux-design",
  component: UiUxDesignPage,
});
const websiteRedesignRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/website-redesign",
  component: WebsiteRedesignPage,
});
const speedOptimizationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/speed-optimization",
  component: SpeedOptimizationPage,
});
const logoDesignRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/logo-design",
  component: LogoDesignPage,
});
const graphicDesignRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/graphic-design",
  component: GraphicDesignPage,
});
const videoEditingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/video-editing",
  component: VideoEditingPage,
});
const motionGraphicsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/motion-graphics",
  component: MotionGraphicsPage,
});
const brandIdentityRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/brand-identity-design",
  component: BrandIdentityPage,
});
const bannerDesignRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/banner-design",
  component: BannerDesignPage,
});
const brochureDesignRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/brochure-design",
  component: BrochureDesignPage,
});
const socialMediaCreativesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/social-media-creatives",
  component: SocialMediaCreativesPage,
});
const routeTree = rootRoute.addChildren([
  indexRoute,
  aboutRoute,
  servicesRoute,
  seoRoute,
  googleAdsRoute,
  socialMediaRoute,
  websiteDesignRoute,
  localSeoRoute,
  leadGenerationRoute,
  onPageSeoRoute,
  offPageSeoRoute,
  technicalSeoRoute,
  searchAdsRoute,
  displayAdsRoute,
  youtubeAdsRoute,
  businessWebsiteRoute,
  ecommerceWebsiteRoute,
  facebookMarketingRoute,
  instagramMarketingRoute,
  privacyPolicyRoute,
  termsConditionsRoute,
  contactRoute,
  blogRoute,
  whatIsSeoRoute,
  googleAdsGuideRoute,
  socialMediaTipsRoute,
  localSeoGuideRoute,
  digitalMarketingStrategiesRoute,
  pricingRoute,
  careersRoute,
  contentMarketingRoute,
  emailMarketingRoute,
  whatsappMarketingRoute,
  influencerMarketingRoute,
  affiliateMarketingRoute,
  onlineReputationRoute,
  linkedInAdsRoute,
  retargetingAdsRoute,
  mobileAdvertisingRoute,
  ecommerceSeoRoute,
  seoAuditRoute,
  keywordResearchRoute,
  linkBuildingRoute,
  guestPostingRoute,
  gmbOptimizationRoute,
  linkedInMarketingRoute,
  twitterMarketingRoute,
  pinterestMarketingRoute,
  socialMediaManagementRoute,
  socialMediaBrandingRoute,
  reelsMarketingRoute,
  wordPressDevRoute,
  landingPageDesignRoute,
  websiteMaintenanceRoute,
  uiUxDesignRoute,
  websiteRedesignRoute,
  speedOptimizationRoute,
  logoDesignRoute,
  graphicDesignRoute,
  videoEditingRoute,
  motionGraphicsRoute,
  brandIdentityRoute,
  bannerDesignRoute,
  brochureDesignRoute,
  socialMediaCreativesRoute,
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
