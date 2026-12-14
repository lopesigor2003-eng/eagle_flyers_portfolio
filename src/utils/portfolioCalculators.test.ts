import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterWebsites,
  countWebsitesByCategory,
  formatProjectCounter,
  buildEmailInquiry,
  selectActiveRowVideoIds,
} from './portfolioCalculators';
import { DESIGNER_PROFILE, WEBSITE_PROJECTS } from '../data/portfolioData';

test('DESIGNER_PROFILE uses updated email and Instagram contact handle', () => {
  assert.equal(DESIGNER_PROFILE.email, 'photoshopeditores@gmail.com');
  assert.equal(DESIGNER_PROFILE.instagram, 'eagle_flyers_designer');
});

test('WEBSITE_PROJECTS contains all 32 local MP4 videos and static JPEG posters', () => {
  assert.equal(WEBSITE_PROJECTS.length, 32);
  const uniqueIds = new Set(WEBSITE_PROJECTS.map((p) => p.id));
  const uniqueUrls = new Set(WEBSITE_PROJECTS.map((p) => p.videoUrl));
  const uniquePosters = new Set(WEBSITE_PROJECTS.map((p) => p.posterUrl));
  assert.equal(uniqueIds.size, 32);
  assert.equal(uniqueUrls.size, 32);
  assert.equal(uniquePosters.size, 32);
  for (const project of WEBSITE_PROJECTS) {
    assert.ok(project.videoUrl.startsWith('/assets/websites/'));
    assert.ok(project.videoUrl.endsWith('.mp4'));
    assert.ok(project.posterUrl.startsWith('/assets/websites/posters/'));
    assert.ok(project.posterUrl.endsWith('.jpg'));
  }
});

test('filterWebsites returns all 32 websites for "all" and filters accurately by industry', () => {
  assert.equal(filterWebsites(WEBSITE_PROJECTS, 'all').length, 32);
  assert.equal(filterWebsites(WEBSITE_PROJECTS, 'food-dining').length, 11);
  assert.equal(filterWebsites(WEBSITE_PROJECTS, 'health-beauty').length, 7);
  assert.equal(filterWebsites(WEBSITE_PROJECTS, 'business-law').length, 6);
  assert.equal(filterWebsites(WEBSITE_PROJECTS, 'fitness-wellness').length, 4);
  assert.equal(filterWebsites(WEBSITE_PROJECTS, 'pets-local').length, 4);
});

test('countWebsitesByCategory sums all category counts cleanly to total', () => {
  const counts = countWebsitesByCategory(WEBSITE_PROJECTS);
  assert.equal(counts.all, 32);
  const sum =
    counts['food-dining'] +
    counts['health-beauty'] +
    counts['business-law'] +
    counts['fitness-wellness'] +
    counts['pets-local'];
  assert.equal(sum, counts.all);
});

test('formatProjectCounter formats 1-based counters safely', () => {
  assert.equal(formatProjectCounter(0, 32), '1 / 32');
  assert.equal(formatProjectCounter(31, 32), '32 / 32');
  assert.equal(formatProjectCounter(-1, 0), '0 / 0');
});

test('buildEmailInquiry formats mailto link targeting photoshopeditores@gmail.com', () => {
  const { mailtoHref, plainSummary } = buildEmailInquiry({
    recipientEmail: 'photoshopeditores@gmail.com',
    clientName: 'Alex Carter',
    currentWebsite: 'https://carterbistro.com',
    industry: 'Food & Dining',
    projectScope: 'Full Business Website',
    details: 'Need a modern mobile-first redesign.',
  });

  assert.ok(mailtoHref.startsWith('mailto:photoshopeditores@gmail.com?subject='));
  assert.ok(plainSummary.includes('Alex Carter'));
  assert.ok(plainSummary.includes('https://carterbistro.com'));
  assert.ok(plainSummary.includes('Food & Dining'));
});

test('selectActiveRowVideoIds activates the visible centered row, switches on scroll, resumes on scroll-back, and caps at 4', () => {
  const viewportHeight = 900;
  const makeRow = (prefix: string, count: number, top: number) =>
    Array.from({ length: count }, (_, idx) => ({
      id: `${prefix}-${idx + 1}`,
      top,
      bottom: top + 560,
      height: 560,
    }));

  // 1. Before entering gallery: zero active videos
  assert.deepEqual(
    selectActiveRowVideoIds(makeRow('r1', 4, 960), viewportHeight),
    []
  );

  // 2. Row 1 centered in view while Row 2 peeks at the bottom: only Row 1 plays (4 videos)
  const atRow1 = [...makeRow('r1', 4, 150), ...makeRow('r2', 4, 740)];
  assert.deepEqual(
    selectActiveRowVideoIds(atRow1, viewportHeight),
    ['r1-1', 'r1-2', 'r1-3', 'r1-4']
  );

  // 3. Scrolled down to Row 2: Row 1 stops, Row 2 plays
  const atRow2 = [...makeRow('r1', 4, -440), ...makeRow('r2', 4, 150), ...makeRow('r3', 4, 740)];
  assert.deepEqual(
    selectActiveRowVideoIds(atRow2, viewportHeight),
    ['r2-1', 'r2-2', 'r2-3', 'r2-4']
  );

  // 4. Scrolled back up to Row 1: Row 1 resumes playing
  assert.deepEqual(
    selectActiveRowVideoIds(atRow1, viewportHeight),
    ['r1-1', 'r1-2', 'r1-3', 'r1-4']
  );

  // 5. Hard cap at 4 even if a wider layout ever has > 4 items in a row
  assert.equal(
    selectActiveRowVideoIds(makeRow('wide', 6, 150), viewportHeight, 4).length,
    4
  );
});

