// Insurance plans for the lookup on /newclone#insurance.
//
// Source: "VitalMD Covered Plan List - Guide", 2026 edition (the group's
// statewide contracting sheet). This file is a Jacksonville reading of it:
//
//   - Plans the sheet limits to other parts of Florida are left out
//     (Miami-Dade, Broward, Palm Beach, "Tri-County", Orlando, Sarasota), and
//     so are employer plans tied to South Florida hospital systems.
//   - Lines that apply to other specialties are left out (dermatology,
//     primary care).
//   - Plan names are cleaned up for spelling, otherwise as written.
//   - The practice chooses not to take any Medicaid plan or Ambetter, whatever
//     the group sheet says, so those are 'out' here (owner, December 2026).
//     The same goes for dual Medicare-Medicaid plans (D-SNP).
//   - UMR through Baptist Health Quality Network is 'in': the sheet's note
//     reads "Baptist Jax UMR (Par)" and the owner confirmed it.
//
// status:
//   'in'   the sheet lists the plan as covered
//   'ask'  the sheet attaches a condition, so the front desk has to confirm
//   'out'  the sheet lists the plan as not contracted
//
// A plan that is missing here is simply unknown: the lookup tells the patient
// to call. Nothing on the page promises coverage; see the notice in
// InsuranceCheck.jsx. Update this file when the yearly sheet arrives and bump
// LIST_YEAR.

export const LIST_YEAR = 2026

const MARKET = 'exchange marketplace obamacare aca healthcare.gov'

export const CARRIERS = [
  {
    name: 'Aetna',
    also: 'cvs',
    plans: [
      { name: 'Aetna HMO', status: 'in' },
      { name: 'Elect Choice (EPO)', status: 'in' },
      { name: 'Aetna Select', status: 'in' },
      { name: 'Open Access Aetna Select', status: 'in' },
      { name: 'Quality Point-of-Service', status: 'in' },
      { name: 'Managed Choice POS', status: 'in' },
      { name: 'USAccess', status: 'in' },
      { name: 'Aetna Open Access HMO / HNO', status: 'in' },
      { name: 'Aetna Open Access Elect Choice', status: 'in' },
      { name: 'Aetna Open Access Managed Choice / Traditional Choice', status: 'in' },
      { name: 'Aetna Choice POS and POS II', status: 'in' },
      { name: 'Open Choice PPO', status: 'in' },
      { name: 'Aetna International', status: 'in' },
      { name: 'Aetna Affordable Health Choices (Indemnity and PPO)', status: 'in' },
      { name: 'Aetna HealthFund (HRA and HSA plans)', status: 'in', also: 'health reimbursement arrangement savings account' },
      { name: 'Pineapple Premier Plan (Aetna Choice POS II network)', status: 'in' },
      { name: 'Aetna Premier Care Network (APCN)', status: 'ask', note: 'Depends on how your plan is designated.' },
      { name: 'Aetna Medicare plans', status: 'ask', also: 'medicare premier plus advantage' },
      { name: 'Aetna HMO D-SNP (Dual Medicare-Medicaid)', status: 'out', also: 'dsnp' },
      { name: 'Aetna Premier Care Network Plus (Baptist and St. Vincent Whole Health)', status: 'out' },
      { name: 'Aetna marketplace plans (QHP Exchange)', status: 'out', also: MARKET },
    ],
  },
  {
    name: 'AvMed',
    plans: [
      { name: 'AvMed Choice', status: 'in' },
      { name: 'AvMed Open Access and Open Access POS', status: 'in' },
      { name: 'AvMed Consumer', status: 'in' },
      { name: 'AvMed HSA-compatible high-deductible plans', status: 'in', also: 'hdhp hsa' },
      { name: 'AvMed Classic POS', status: 'in' },
      { name: 'AvMed Empower', status: 'in' },
      { name: 'AvMed Elect', status: 'in' },
      { name: 'AvMed Flex', status: 'in' },
      { name: 'Health Trust Elite and Elite Choice', status: 'in' },
      { name: 'AvMed Premiere Network', status: 'ask' },
      { name: 'AvMed Select', status: 'ask' },
      { name: 'AvMed Engage', status: 'ask' },
      { name: 'AvMed Medicare Advantage and Medicare ONE', status: 'out' },
      { name: 'AvMed Premium Saver', status: 'out' },
      { name: 'AvMed marketplace plans (Exchange, Silver Benefit, Entrust, HIX)', status: 'out', also: MARKET },
    ],
  },
  {
    name: 'Cigna',
    plans: [
      { name: 'Cigna Open Access Plus', status: 'in', also: 'oap' },
      { name: 'Cigna PPO', status: 'in' },
      { name: 'Cigna HMO or POS network', status: 'in' },
      { name: 'Cigna EPO', status: 'in' },
      { name: 'Cigna Choice Fund OA Plus', status: 'in' },
      { name: 'Cigna Vantage Flex', status: 'in' },
      { name: 'Cigna CareLink', status: 'in' },
      { name: 'Cigna LocalPlus', status: 'in' },
      { name: 'Cigna MVP', status: 'in' },
      { name: 'Cigna Strategic Alliance', status: 'in' },
      { name: 'Cigna and Providence Health Plan', status: 'in' },
      { name: 'Freedom Life', status: 'in' },
      { name: 'Cigna Medicare (HealthSpring)', status: 'ask' },
      { name: 'Cigna Select Plan', status: 'out' },
      { name: 'Cigna Care Network (CCN, tiered benefits)', status: 'out' },
      { name: 'Cigna Connect (marketplace plans)', status: 'out', also: MARKET },
    ],
  },
  {
    name: 'Florida Blue',
    also: 'bcbs blue cross blue shield bluecross blueshield',
    plans: [
      { name: 'BlueOptions, including marketplace Bronze, Silver and Gold', status: 'in', also: `blue options ${MARKET}` },
      { name: 'BlueCare, including BlueCare 47', status: 'in', also: 'health options' },
      { name: 'BlueChoice', status: 'in', also: 'blue choice' },
      { name: 'NetworkBlue and GoBlue', status: 'in' },
      { name: 'Preferred Patient Care PPO', status: 'in' },
      { name: 'Traditional', status: 'in' },
      { name: 'SimplyBlue HMO', status: 'in', also: 'simply blue' },
      { name: 'Blue High-Performance Network (Blue HPN)', status: 'in' },
      { name: 'Truli for Health HMO', status: 'in' },
      { name: 'GeoBlue', status: 'in', also: 'geo blue' },
      { name: 'CareFirst', status: 'in' },
      { name: 'BlueMedicare Group PPO', status: 'in' },
      { name: 'Patriot PPO Medicare', status: 'in' },
      { name: 'BlueMedicare MyTime Plus HMO', status: 'ask' },
      { name: 'Blue Cross Blue Shield plans from another state (BlueCard)', status: 'ask', also: 'out of state anthem' },
      { name: 'BlueSelect', status: 'out', also: 'blue select' },
      { name: 'myBlue HMO', status: 'out', also: 'my blue' },
      { name: 'BCBS Performance Blue EPO', status: 'out' },
      { name: 'Florida Blue HMO Medicare', status: 'out' },
      { name: 'BlueMedicare Classic Plus HMO', status: 'out' },
    ],
  },
  {
    name: 'Humana',
    plans: [
      { name: 'Humana Medicare HMO', status: 'ask' },
      { name: 'Humana Medicare PPO', status: 'ask' },
      { name: 'Humana Medicaid and MediKids', status: 'out' },
      { name: 'Humana ChoiceCare network plans', status: 'out', also: 'choice care commercial employer ppo' },
      { name: 'Humana marketplace plans', status: 'out', also: MARKET },
    ],
  },
  {
    name: 'Tricare',
    also: 'military humana navy',
    plans: [
      { name: 'Tricare Prime, Select and East', status: 'in', note: 'Active duty, retirees and family.' },
      { name: 'CHAMPVA', status: 'ask', also: 'champ va veterans' },
    ],
  },
  {
    name: 'UnitedHealthcare',
    also: 'uhc united healthcare',
    plans: [
      { name: 'UnitedHealthcare commercial plans', status: 'in', note: 'Except the plans marked not in network below.', also: 'employer' },
      { name: 'UnitedHealthcare Choice Plus', status: 'in' },
      { name: 'UHC Select Plus', status: 'in' },
      { name: 'UHC Navigate', status: 'in' },
      { name: 'UHC Core', status: 'in' },
      { name: 'UHC Bind / Surest', status: 'in' },
      { name: 'UHC Pineapple Plus', status: 'in' },
      { name: 'UnitedHealth One (Golden Rule)', status: 'in' },
      { name: 'All Savers', status: 'in' },
      { name: 'OneNet PPO', status: 'in' },
      { name: 'UMR', status: 'in' },
      { name: 'UMR through Baptist Health (BHQN)', status: 'in', also: 'baptist health quality network jax jacksonville employee' },
      { name: 'UHC GEHA', status: 'in' },
      { name: 'UHC Walmart plan', status: 'in' },
      { name: 'UHC Student Resources', status: 'in' },
      { name: 'NHP commercial plans', status: 'in', also: 'neighborhood health partnership' },
      { name: 'Medica Choice Passport', status: 'in' },
      { name: 'Best Doctors (International)', status: 'in' },
      { name: 'AARP Medicare Advantage (Regional PPO, including Patriot)', status: 'in' },
      { name: 'AARP by Secure Horizons', status: 'in', also: 'medicare' },
      { name: 'Evercare Medicare', status: 'in' },
      { name: 'WellMed Medicare', status: 'in', also: 'well med' },
      { name: 'UHC Silver Medicare', status: 'in' },
      { name: 'Oxford, Freedom, Metro and Liberty network plans', status: 'ask', note: 'Only when your card also lists Choice Plus.' },
      { name: 'UnitedHealthcare Dual Complete (Dual Medicare-Medicaid)', status: 'out', also: 'dsnp d-snp' },
      { name: 'UHC Medicaid and MediKids', status: 'out' },
      { name: 'UHC Compass', status: 'out' },
      { name: 'UnitedHealthcare marketplace plans, including Gold Advantage Plus', status: 'out', also: MARKET },
      { name: 'Medica and Preferred Care Partners', status: 'out' },
    ],
  },
  {
    name: 'Other plans',
    also: 'other smaller',
    plans: [
      { name: 'MultiPlan / PHCS / Beech Street', status: 'in', note: 'Includes Bankers Life and United American.', also: 'beechstreet bankers life casualty united american' },
      { name: 'Oscar (marketplace plans)', status: 'in', also: `oscar health ${MARKET}` },
      { name: 'WellCare Medicare', status: 'in', also: 'well care' },
      { name: 'AmeriPlan', status: 'in' },
      { name: 'Evolutions (Prime and Prime Tier 1 networks)', status: 'in' },
      { name: 'Global Health', status: 'in' },
      { name: 'Medicaid plans, from any company', status: 'out', also: 'florida medicaid mma managed medical assistance simply molina' },
      { name: 'Ambetter (Sunshine Health)', status: 'out', also: MARKET },
      { name: 'Sunshine Health Medicaid (MMA)', status: 'out' },
      { name: 'Wellpoint', status: 'out' },
    ],
  },
]
