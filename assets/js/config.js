/**
 * Central site configuration for Welcome Home Rent Assistance.
 *
 * Replace placeholder values before public launch. See README.md.
 * Do not invent a legal entity name or production domain.
 */
window.WHRA_CONFIG = {
  programName: "Welcome Home Rent Assistance",
  partnershipLine:
    "Presented by Catholic Charities USA in partnership with Private Property Management",

  /**
   * Temporary mailbox for this preview build.
   * Replace before public deployment unless the program controls this mailbox.
   */
  supportEmail: "placeholder@gmail.com",

  ppmUrl: "https://privatepropmanagement.com/",
  ccusaUrl: "https://www.catholiccharitiesusa.org/",

  /**
   * TODO: set the purchased production domain (no trailing slash).
   */
  canonicalOrigin: "https://TODO-set-production-domain.example",

  /**
   * When true, the Stories navigation link and homepage promotion stay hidden
   * unless at least one recipient record is publishable.
   * Set to false only for local review of unpublished safeguards.
   */
  production: true
};
