import { WebsiteProject, WebsiteCategory } from '../types/portfolio';

/**
 * Filter website projects by industry category
 */
export function filterWebsites(
  projects: WebsiteProject[],
  activeCategory: WebsiteCategory
): WebsiteProject[] {
  if (activeCategory === 'all') {
    return projects;
  }
  return projects.filter((item) => item.category === activeCategory);
}

/**
 * Count website projects per category for filter tab badges
 */
export function countWebsitesByCategory(
  projects: WebsiteProject[]
): Record<WebsiteCategory, number> {
  const counts: Record<WebsiteCategory, number> = {
    all: projects.length,
    'food-dining': 0,
    'health-beauty': 0,
    'business-law': 0,
    'fitness-wellness': 0,
    'pets-local': 0,
  };

  for (const project of projects) {
    counts[project.category] += 1;
  }

  return counts;
}

/**
 * Format 1-based counter string for fullscreen preview navigation
 */
export function formatProjectCounter(index: number, total: number): string {
  if (total <= 0 || index < 0) return '0 / 0';
  return `${index + 1} / ${total}`;
}

export interface EmailInquiryPayload {
  recipientEmail: string;
  clientName: string;
  currentWebsite?: string;
  industry: string;
  projectScope: string;
  details?: string;
}

/**
 * Build a clean mailto URL and plain-text summary for international email inquiries
 */
export function buildEmailInquiry(payload: EmailInquiryPayload): {
  mailtoHref: string;
  plainSummary: string;
} {
  const safeName = payload.clientName.trim() || 'Business Owner';
  const safeSite = payload.currentWebsite?.trim() || 'Not provided';
  const safeDetails =
    payload.details?.trim() ||
    'Looking forward to discussing timeline, design direction, and pricing.';

  const subject = `Website Project Inquiry — ${safeName} (${payload.industry})`;
  const plainSummary = [
    `Hello Igor,`,
    ``,
    `I saw your website design portfolio and would like to request a quote for a custom website.`,
    ``,
    `Name / Business: ${safeName}`,
    `Current Website: ${safeSite}`,
    `Industry: ${payload.industry}`,
    `Project Scope: ${payload.projectScope}`,
    `Project Details: ${safeDetails}`,
  ].join('\n');

  const mailtoHref = `mailto:${payload.recipientEmail}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(plainSummary)}`;

  return { mailtoHref, plainSummary };
}

export interface CardViewportRect {
  id: string;
  top: number;
  bottom: number;
  height: number;
}

/**
 * Select the single visible row closest to the viewport's visual center,
 * returning up to `maxActive` (default 4) website IDs so scroll-following
 * playback stays smooth without overloading browser video decoders.
 */
export function selectActiveRowVideoIds(
  rects: CardViewportRect[],
  viewportHeight: number,
  maxActive = 4
): string[] {
  if (viewportHeight <= 0 || maxActive <= 0 || rects.length === 0) {
    return [];
  }

  const minVisibleRatio = 0.2;
  const visibleCards = rects.filter((card) => {
    if (card.height <= 0) return false;
    const visibleTop = Math.max(card.top, 0);
    const visibleBottom = Math.min(card.bottom, viewportHeight);
    const visibleHeight = Math.max(0, visibleBottom - visibleTop);
    return visibleHeight / card.height >= minVisibleRatio;
  });

  if (visibleCards.length === 0) {
    return [];
  }

  const rows: { anchorTop: number; cards: CardViewportRect[] }[] = [];
  const rowTolerancePx = 24;

  for (const card of visibleCards) {
    const existingRow = rows.find(
      (row) => Math.abs(row.anchorTop - card.top) <= rowTolerancePx
    );
    if (existingRow) {
      existingRow.cards.push(card);
    } else {
      rows.push({ anchorTop: card.top, cards: [card] });
    }
  }

  const focalY = viewportHeight * 0.48;
  let bestRow = rows[0];
  let bestDistance = Infinity;

  for (const row of rows) {
    const sample = row.cards[0];
    const rowCenter = (sample.top + sample.bottom) / 2;
    const distance = Math.abs(rowCenter - focalY);
    if (distance < bestDistance) {
      bestDistance = distance;
      bestRow = row;
    }
  }

  return bestRow.cards.slice(0, maxActive).map((card) => card.id);
}

