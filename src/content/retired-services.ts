/**
 * The thirteen /services/[slug] pages were folded into the seven /solutions
 * practices. Each old slug maps to the page that now covers it. Used by the
 * redirects in next.config.ts and by anything that still refers to old slugs.
 */
export const retiredServices: Record<string, string> = {
  "android-app-development": "/solutions/app-development",
  "ios-app-development": "/solutions/app-development",
  "flutter-app-development": "/solutions/app-development",
  "react-native-development": "/solutions/app-development",
  "custom-web-application-development": "/solutions/web-platforms",
  "saas-development": "/solutions/web-platforms",
  "backend-api-development": "/solutions/web-platforms",
  "mvp-development": "/solutions/mvp-prototyping",
  "ai-product-development": "/solutions/ai-development",
  "ai-automation-agentic-ai": "/solutions/ai-development",
  "ui-ux-design": "/solutions/product-design",
  "dedicated-engineering-teams": "/talent",
  "application-maintenance-devops": "/solutions/cloud",
};
