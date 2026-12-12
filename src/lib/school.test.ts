import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ADMISSION_SHEET_HEADERS,
  BOARDING_ANNUAL_FEE,
  BOARD_TOPPERS_X,
  BOARD_TOPPERS_XII,
  CAMPUS_HIGHLIGHTS,
  CBSE_MANDATORY_DISCLOSURE,
  CLASS_FEE_STRUCTURES,
  EXPERIENCE_PANELS,
  GALLERY_ALBUMS,
  HOUSE_CABINETS,
  LEADERSHIP_MESSAGES,
  MANAGING_COMMITTEE,
  QUERY_SHEET_HEADERS,
  SCHOOL_CONTACT_CHANNELS,
  SCHOOL_FACILITIES,
  SCHOOL_IDENTITY,
  SCHOOL_NOTICES,
  SCHOOL_PEOPLE,
  SCHOOL_STORIES,
  SPORTS_SHINING_STARS,
  TRANSPORT_ANNUAL_FEE,
  VISION_PILLARS,
  VIRTUAL_TOUR_VIEWPOINTS,
  calculateClassFeeTotal,
  computeAstrolabePose,
  computeCursorBearingDeg,
  createAdmissionReference,
  createQueryReference,
  filterGalleryAlbums,
  filterNotices,
  formatAdmissionSheetRow,
  formatQuerySheetRow,
  nextExperienceIndex,
  normalizePanoramaYaw,
  parseSpreadsheetId,
  searchTransferCertificates,
  stepTourViewpoint,
  validateAdmissionInput,
  validateQueryInput,
} from './school';

test('school datasets cover official Kashipur CBSE details, leadership, gallery, toppers, faculty, and channels', () => {
  assert.equal(SCHOOL_IDENTITY.cbseAffiliationNo, '3530263');
  assert.equal(SCHOOL_IDENTITY.cbseSchoolCode, '81489');
  assert.equal(LEADERSHIP_MESSAGES.length, 2);
  assert.equal(LEADERSHIP_MESSAGES[0].name, 'Mrs. Mukta Singh');
  assert.equal(LEADERSHIP_MESSAGES[1].name, 'Mr. Anuj Bhatia');

  assert.equal(GALLERY_ALBUMS.length, 16);
  for (const album of GALLERY_ALBUMS) {
    assert.ok(album.photos.length >= 4);
    assert.ok(album.coverUrl.startsWith('/images/samar/'));
  }

  assert.equal(SCHOOL_NOTICES.length, 8);
  assert.equal(SCHOOL_FACILITIES.length, 8);
  assert.equal(MANAGING_COMMITTEE.length, 16);
  assert.equal(HOUSE_CABINETS.length, 4);
  assert.ok(BOARD_TOPPERS_XII.length >= 6);
  assert.ok(BOARD_TOPPERS_X.length >= 6);
  assert.ok(SPORTS_SHINING_STARS.length >= 4);
  assert.equal(CBSE_MANDATORY_DISCLOSURE.generalInfo[1].detail, '3530263');

  assert.equal(VISION_PILLARS.length, 3);
  assert.equal(EXPERIENCE_PANELS.length, 3);
  for (const panel of EXPERIENCE_PANELS) {
    assert.equal(panel.cards.length, 3);
  }

  const tanzeem = SCHOOL_PEOPLE.find((person) => person.name === 'Mr. Tanzeem Khan');
  const runa = SCHOOL_PEOPLE.find((person) => person.name === 'Mrs. Runa Tabazzum');
  assert.ok(tanzeem);
  assert.equal(tanzeem.sinceLabel, '25 Years of Experience');
  assert.ok(runa);
  assert.equal(runa.sinceLabel, '20 Years of Experience');

  assert.equal(SCHOOL_STORIES.length, 3);
  assert.equal(CAMPUS_HIGHLIGHTS.length, 4);
  assert.equal(CLASS_FEE_STRUCTURES.length, 5);
  assert.equal(SCHOOL_CONTACT_CHANNELS.mobileDisplay, '+91 1234567890');
  assert.equal(SCHOOL_CONTACT_CHANNELS.officePhoneDisplay, '+91 6396448375');
  assert.equal(SCHOOL_CONTACT_CHANNELS.whatsappDisplay, '+91 1234567890');
});

test('gallery, notice, and Transfer Certificate filters return expected slices cleanly', () => {
  assert.equal(filterGalleryAlbums(GALLERY_ALBUMS, 'All').length, 16);
  const tours = filterGalleryAlbums(GALLERY_ALBUMS, 'Tours & Excursions');
  assert.ok(tours.length >= 4);
  assert.ok(tours.every((a) => a.category === 'Tours & Excursions'));

  assert.equal(filterNotices(SCHOOL_NOTICES, 'All').length, 8);
  assert.ok(filterNotices(SCHOOL_NOTICES, 'Date Sheet').length >= 5);

  const byAdm = searchTransferCertificates('SSH/2021/1042', 'admissionNo');
  assert.equal(byAdm.length, 1);
  assert.equal(byAdm[0].studentName, 'Aarav Mehra');

  const byName = searchTransferCertificates('kavya', 'candidateName');
  assert.equal(byName.length, 1);
  assert.equal(byName[0].admissionNo, 'SSH/2020/0884');
  assert.equal(searchTransferCertificates('', 'admissionNo').length, 0);
});

test('fee calculator computes class fee breakdown, boarding eligibility, transport, and quarterly payments', () => {
  const lower = CLASS_FEE_STRUCTURES.find((item) => item.id === 'k-2')!;
  const lowerWithBoarding = calculateClassFeeTotal(lower, { boarding: true, transport: true });
  assert.equal(lower.boardingEligible, false);
  assert.equal(lowerWithBoarding.optionalFeesTotal, TRANSPORT_ANNUAL_FEE);
  assert.equal(
    lowerWithBoarding.grandAnnualTotal,
    lowerWithBoarding.baseAnnualTotal + TRANSPORT_ANNUAL_FEE
  );

  const upper = CLASS_FEE_STRUCTURES.find((item) => item.id === 'g-11-12')!;
  const upperFull = calculateClassFeeTotal(upper, { boarding: true, transport: false });
  assert.equal(upper.boardingEligible, true);
  assert.equal(upperFull.optionalFeesTotal, BOARDING_ANNUAL_FEE);
  assert.equal(upperFull.quarterlyInstallment, Math.round(upperFull.grandAnnualTotal / 4));
});

test('carousel navigation wraps cleanly and multi-angle astrolabe rotates across scroll progress', () => {
  assert.equal(nextExperienceIndex(0, 1, 3), 1);
  assert.equal(nextExperienceIndex(2, 1, 3), 0);
  assert.equal(nextExperienceIndex(0, -1, 3), 2);

  const start = computeAstrolabePose(0);
  const mid = computeAstrolabePose(0.5);
  const end = computeAstrolabePose(1);
  assert.equal(start.rotateZDeg, 0);
  assert.notEqual(mid.rotateYDeg, 0);
  assert.ok(end.rotateZDeg > mid.rotateZDeg);
});

test('admission validation flags invalid fields and formats official Samar Study Hall reference ID', () => {
  const invalid = validateAdmissionInput({
    applicantType: 'Parent',
    studentName: 'A',
    guardianName: '',
    email: 'not-an-email',
    phone: '123',
    gradeClassId: 'g-9-10',
    enrollmentMode: 'Day Scholar',
    statement: 'Too short',
  });
  assert.ok(invalid.studentName);
  assert.ok(invalid.guardianName);
  assert.ok(invalid.email);
  assert.ok(invalid.phone);
  assert.ok(invalid.statement);

  const valid = validateAdmissionInput({
    applicantType: 'Parent',
    studentName: 'Oliver Bennett',
    guardianName: 'Claire Bennett',
    email: 'claire.bennett@example.com',
    phone: '+1 555 234 5678',
    gradeClassId: 'g-9-10',
    enrollmentMode: 'Day Scholar',
    statement: 'Oliver excels in physics and chamber violin and wishes to join Upper School.',
  });
  assert.deepEqual(valid, {});
  assert.equal(createAdmissionReference('Oliver Bennett', 'g-9-10'), 'SSH-2026-OLI-G910');
});

test('parent query validation, spreadsheet ID parser, and sheet row formatting work cleanly', () => {
  const invalidQuery = validateQueryInput({
    senderName: 'A',
    phone: '123',
    email: 'bad-email',
    topic: '',
    message: 'Hi',
  });
  assert.ok(invalidQuery.senderName);
  assert.ok(invalidQuery.phone);
  assert.ok(invalidQuery.email);
  assert.ok(invalidQuery.message);

  const validQuery = validateQueryInput({
    senderName: 'Ayesha Verma',
    phone: '+91 9876543210',
    email: '',
    topic: 'Bus Route & Timing',
    message: 'Could you share morning school bus pickup timing for Grade 4?',
  });
  assert.deepEqual(validQuery, {});
  assert.match(createQueryReference('Ayesha Verma'), /^QRY-2026-AYE-\d{2}$/);

  assert.equal(
    parseSpreadsheetId('https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit#gid=0'),
    '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms'
  );
  assert.equal(
    parseSpreadsheetId('1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms'),
    '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms'
  );
  assert.equal(parseSpreadsheetId('short'), null);

  const admissionRow = formatAdmissionSheetRow({
    submittedAt: '2026-12-11T09:00:00Z',
    referenceId: 'SSH-2026-OLI-G910',
    input: {
      applicantType: 'Parent',
      studentName: 'Oliver Bennett',
      guardianName: 'Claire Bennett',
      email: 'claire@example.com',
      phone: '+91 1234567890',
      gradeClassId: 'g-9-10',
      enrollmentMode: 'Day Scholar',
      statement: 'Interested in Upper School robotics and science track.',
    },
    gradeLabel: 'Grades 9 – 10',
    annualFeeQuote: 22600,
  });
  assert.equal(admissionRow.length, ADMISSION_SHEET_HEADERS.length);
  assert.equal(admissionRow[9], '$22,600');

  const queryRow = formatQuerySheetRow({
    submittedAt: '2026-12-11T09:05:00Z',
    referenceId: 'QRY-2026-AYE-11',
    input: {
      senderName: 'Ayesha Verma',
      phone: '+91 1234567890',
      email: 'ayesha@example.com',
      topic: 'Fee Schedule',
      message: 'Please confirm sibling fee concession options.',
    },
  });
  assert.equal(queryRow.length, QUERY_SHEET_HEADERS.length);
  assert.equal(queryRow[5], 'Fee Schedule');
});

test('virtual campus tour includes library, science labs, and sports grounds plus yaw/bearing helpers', () => {
  assert.equal(VIRTUAL_TOUR_VIEWPOINTS.length, 3);
  assert.deepEqual(
    VIRTUAL_TOUR_VIEWPOINTS.map((v) => v.id),
    ['library', 'science-labs', 'sports-grounds']
  );
  for (const vp of VIRTUAL_TOUR_VIEWPOINTS) {
    assert.ok(vp.imageUrl.startsWith('/images/samar/panorama_'));
    assert.equal(vp.hotspots.length, 3);
  }

  assert.equal(normalizePanoramaYaw(375), 15);
  assert.equal(normalizePanoramaYaw(-45), 315);
  assert.equal(stepTourViewpoint(0, -1, 3), 2);
  assert.equal(stepTourViewpoint(2, 1, 3), 0);
  assert.equal(computeCursorBearingDeg(0, -100), 0);
  assert.equal(computeCursorBearingDeg(100, 0), 90);
});

test('intro choreography drops crest into open Arch Portal Sanctuary and unlocks Enter at scroll end', async () => {
  const { computeIntroChoreography } = await import('./school');
  const top = computeIntroChoreography(0);
  assert.equal(top.phase, 'drop');
  assert.ok(top.logoOffsetY < -150);
  assert.equal(top.enterUnlocked, false);
  assert.equal(top.portalLocked, false);

  const mid = computeIntroChoreography(0.5);
  assert.equal(mid.phase, 'descend');
  assert.ok(mid.portalAperture > 0.7);
  assert.ok(mid.logoOffsetY > top.logoOffsetY);

  const end = computeIntroChoreography(1);
  assert.equal(end.phase, 'ready');
  assert.equal(end.logoOffsetY, 0);
  assert.equal(end.portalLocked, true);
  assert.equal(end.enterUnlocked, true);
});

test('multi-page router resolves all dedicated school pages cleanly', async () => {
  const {
    DEDICATED_SCHOOL_DIRECTORY,
    SCHOOL_PAGE_PATHS,
    parseSchoolPageFromPath,
  } = await import('./school');

  assert.equal(parseSchoolPageFromPath('/'), 'home');
  assert.equal(parseSchoolPageFromPath('/admissions'), 'admissions');
  assert.equal(parseSchoolPageFromPath('/admissions/'), 'admissions');
  assert.equal(parseSchoolPageFromPath('/about'), 'about');
  assert.equal(parseSchoolPageFromPath('/notices'), 'notices');
  assert.equal(parseSchoolPageFromPath('/academics'), 'academics');
  assert.equal(parseSchoolPageFromPath('/virtual-tour'), 'virtual-tour');
  assert.equal(parseSchoolPageFromPath('/gallery'), 'gallery');
  assert.equal(parseSchoolPageFromPath('/faculty'), 'faculty');
  assert.equal(parseSchoolPageFromPath('/contact'), 'contact');
  assert.equal(parseSchoolPageFromPath('/unknown-route'), 'home');

  assert.equal(DEDICATED_SCHOOL_DIRECTORY.length, 8);
  for (const page of DEDICATED_SCHOOL_DIRECTORY) {
    assert.ok(SCHOOL_PAGE_PATHS[page.id].startsWith('/'));
    assert.ok(page.title.length > 0 && page.ctaLabel.length > 0);
  }
});

test('3D logo uses lighter watermark opacity and hides whenever a popup or hovered icon triggers', async () => {
  const { LOGO_WATERMARK_OPACITY_RANGE, shouldHideScrollLogo } = await import('./school');

  for (const alpha of LOGO_WATERMARK_OPACITY_RANGE) {
    assert.ok(alpha >= 0.2 && alpha <= 0.36);
  }

  assert.equal(shouldHideScrollLogo({ isHoveringPopTarget: false, hasActiveOverlay: false }), false);
  assert.equal(shouldHideScrollLogo({ isHoveringPopTarget: true, hasActiveOverlay: false }), true);
  assert.equal(shouldHideScrollLogo({ isHoveringPopTarget: false, hasActiveOverlay: true }), true);
  assert.equal(shouldHideScrollLogo({ isHoveringPopTarget: true, hasActiveOverlay: true }), true);
});

