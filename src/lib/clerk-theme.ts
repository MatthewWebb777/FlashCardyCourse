import { dark } from "@clerk/themes";
import type { Appearance } from "@clerk/types";

export const clerkAppearance: Appearance = {
  baseTheme: undefined, // Will be set dynamically based on theme
  variables: {
    colorPrimary: "hsl(0 0% 9%)",
    colorBackground: "hsl(0 0% 100%)",
    colorInputBackground: "hsl(0 0% 100%)",
    colorInputText: "hsl(0 0% 3.9%)",
    colorText: "hsl(0 0% 3.9%)",
    colorTextSecondary: "hsl(0 0% 45.1%)",
    colorNeutral: "hsl(0 0% 89.8%)",
    colorDanger: "hsl(0 84.2% 60.2%)",
    borderRadius: "0.5rem",
    fontFamily: "var(--font-roboto-condensed), sans-serif",
  },
  elements: {
    formButtonPrimary:
      "bg-primary text-primary-foreground hover:bg-primary/90",
    card: "bg-card border-border shadow-sm",
    headerTitle: "text-foreground font-bold",
    headerSubtitle: "text-muted-foreground",
    socialButtonsBlockButton:
      "border-input bg-background hover:bg-accent hover:text-accent-foreground",
    socialButtonsBlockButtonText: "text-foreground font-medium",
    formFieldLabel: "text-foreground",
    formFieldInput:
      "border-input bg-background text-foreground focus:ring-ring",
    footerActionLink: "text-primary hover:text-primary/90",
    identityPreviewText: "text-foreground",
    identityPreviewEditButtonIcon: "text-muted-foreground",
    formFieldInputShowPasswordButton: "text-muted-foreground hover:text-foreground",
    otpCodeFieldInput: "border-input bg-background text-foreground",
    formResendCodeLink: "text-primary",
    navbar: "bg-card border-b",
    navbarButton: "text-muted-foreground hover:text-foreground hover:bg-accent",
    pageScrollBox: "bg-background",
    page: "bg-background",
    modalContent: "bg-card border-border",
    modalCloseButton: "text-muted-foreground hover:text-foreground",
    profileSection: "border-border",
    profileSectionTitle: "text-foreground",
    profileSectionContent: "text-foreground",
    badge: "bg-secondary text-secondary-foreground",
    accordionTriggerButton: "hover:bg-accent",
    formFieldAction: "text-muted-foreground hover:text-foreground",
  },
};

export const clerkDarkAppearance: Appearance = {
  baseTheme: dark,
  variables: {
    colorPrimary: "hsl(0 0% 98%)",
    colorBackground: "hsl(0 0% 3.9%)",
    colorInputBackground: "hsl(0 0% 3.9%)",
    colorInputText: "hsl(0 0% 98%)",
    colorText: "hsl(0 0% 98%)",
    colorTextSecondary: "hsl(0 0% 63.9%)",
    colorNeutral: "hsl(0 0% 14.9%)",
    colorDanger: "hsl(0 62.8% 30.6%)",
    borderRadius: "0.5rem",
    fontFamily: "var(--font-roboto-condensed), sans-serif",
  },
  elements: {
    formButtonPrimary:
      "bg-primary text-primary-foreground hover:bg-primary/90",
    card: "bg-card border-border shadow-sm",
    headerTitle: "text-foreground font-bold",
    headerSubtitle: "text-muted-foreground",
    socialButtonsBlockButton:
      "border-input bg-background hover:bg-accent hover:text-accent-foreground",
    socialButtonsBlockButtonText: "text-foreground font-medium",
    formFieldLabel: "text-foreground",
    formFieldInput:
      "border-input bg-background text-foreground focus:ring-ring",
    footerActionLink: "text-primary hover:text-primary/90",
    identityPreviewText: "text-foreground",
    identityPreviewEditButtonIcon: "text-muted-foreground",
    formFieldInputShowPasswordButton: "text-muted-foreground hover:text-foreground",
    otpCodeFieldInput: "border-input bg-background text-foreground",
    formResendCodeLink: "text-primary",
    navbar: "bg-card border-b",
    navbarButton: "text-muted-foreground hover:text-foreground hover:bg-accent",
    pageScrollBox: "bg-background",
    page: "bg-background",
    modalContent: "bg-card border-border",
    modalCloseButton: "text-muted-foreground hover:text-foreground",
    profileSection: "border-border",
    profileSectionTitle: "text-foreground",
    profileSectionContent: "text-foreground",
    badge: "bg-secondary text-secondary-foreground",
    accordionTriggerButton: "hover:bg-accent",
    formFieldAction: "text-muted-foreground hover:text-foreground",
  },
};

