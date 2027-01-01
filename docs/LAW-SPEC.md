# LAW-SPEC: New Zealand 2026 Residential Tenancy Bond & Pet Bond Caps (`nz-rental-bond`)

## 1. Metadata & Effective Window
- **App Slug**: `nz-rental-bond`
- **Jurisdiction**: New Zealand (NZ — MBIE / Tenancy Services)
- **Statute / Scheme**: Residential Tenancies Act 1986 & Residential Tenancies Amendment Act 2024/2025 — Max 4 Weeks General Bond (s 18), Max 2 Weeks Pet Bond (s 18A, Disability Assist Dogs Exempt), Max 2 Weeks Rent in Advance (s 23), & 23 Working Days Mandatory Lodgement (s 19)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-04-01`
- **Currency & Rounding**: NZD (NZ$); exact integer cents with HALF_UP rounding to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Tenancy Services (MBIE New Zealand) | Charging a Bond — Maximum 4 Weeks' Rent & 23 Working Days Lodgement Deadline | https://www.tenancy.govt.nz/rent-bond-and-bills/bond/charging-a-bond/ |
| S2 | Tenancy Services (MBIE New Zealand) | Pet Bonds — Maximum 2 Weeks' Rent & Disability Assist Dog Exemption | https://www.tenancy.govt.nz/rent-bond-and-bills/bond/pet-bonds/ |
| S3 | Tenancy Services (MBIE New Zealand) | Rent in Advance — Maximum 2 Weeks' Rent in Advance (s 23 RTA) | https://www.tenancy.govt.nz/rent-bond-and-bills/rent/charging-rent/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `weeklyRentNzd` | money (NZD) | `1.00` .. `50000.00` | `600.00` | Strict positive weekly contractual residential rent in NZD (ungrouped, ≤ 2 decimal places). |
| `hasConsentedPet` | enum | `no` \| `yes` | `no` | Whether the landlord has consented to a pet on the tenancy. |
| `isDisabilityAssistDog` | enum | `no` \| `yes` | `no` | Whether the animal is a certified disability assist dog (Dog Control Act 1996) — statutorily exempt from pet bond ($0). |
| `proposedBondNzd` | money (NZD) | `0.00` .. `500000.00` | `2400.00` | Total bond amount requested by landlord to audit against statutory bond cap. |
| `proposedAdvanceNzd` | money (NZD) | `0.00` .. `500000.00` | `1200.00` | Rent in advance requested by landlord to audit against the 2-week statutory cap (s 23 RTA). |

### 3.2 Core Statutory Constants (2026, S1, S2, S3)
1. **General Bond Cap (s 18 RTA)**: **`4 × weeklyRentNzd`**.
2. **Pet Bond Cap (s 18A RTA, effective 1 Dec 2025 & in force 2026)**: **`2 × weeklyRentNzd`** if `hasConsentedPet == "yes"` AND `isDisabilityAssistDog == "no"`, else **`0`**. Disability assist dogs are statutorily exempt (`$0` pet bond even if `hasConsentedPet == "yes"`). Max combined bond = **`6 × weeklyRentNzd`** (or `4 × weeklyRentNzd` when no pet or disability assist dog).
3. **Rent in Advance Cap (s 23 RTA)**: **`2 × weeklyRentNzd`** (a landlord cannot require more than 2 weeks' rent in advance, or ask for rent before the previous period expires).
4. **Max Legal Upfront Move-In Total**: **`maxTotalBondNzd + maxRentAdvanceNzd`** (up to `6 × weeklyRentNzd` without pet / with disability assist dog, or `8 × weeklyRentNzd` with consented non-assist pet).
5. **Mandatory Bond Lodgement Deadline (s 19 RTA)**: **`23 working days`** from receipt to lodge bond with Tenancy Services.

### 3.3 Exact Calculation Algorithm
```text
maxGeneralBondNzd            = round2(weeklyRentNzd * 4)
petBondApplies               = (hasConsentedPet == "yes") and (isDisabilityAssistDog == "no")
petBondExemptAssistDog       = (hasConsentedPet == "yes") and (isDisabilityAssistDog == "yes")
maxPetBondNzd                = petBondApplies ? round2(weeklyRentNzd * 2) : 0
maxTotalBondNzd              = round2(maxGeneralBondNzd + maxPetBondNzd)
unlawfulExcessNzd            = round2(max(0, proposedBondNzd - maxTotalBondNzd))
bondCompliant                = (proposedBondNzd <= maxTotalBondNzd)
maxRentAdvanceNzd            = round2(weeklyRentNzd * 2)
advanceExcessNzd             = round2(max(0, proposedAdvanceNzd - maxRentAdvanceNzd))
advanceCompliant             = (proposedAdvanceNzd <= maxRentAdvanceNzd)
maxTotalUpfrontNzd           = round2(maxTotalBondNzd + maxRentAdvanceNzd)
totalProposedUpfrontNzd      = round2(proposedBondNzd + proposedAdvanceNzd)
totalUnlawfulExcessNzd       = round2(unlawfulExcessNzd + advanceExcessNzd)
allCompliant                 = bondCompliant and advanceCompliant
proposedBondWeeksBps         = round(proposedBondNzd * 100 / weeklyRentNzd)
lodgementDeadlineWorkingDays = 23
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (NZ$600/wk, no pet -> max general NZ$2,400, pet NZ$0, total bond NZ$2,400, advance NZ$1,200, upfront NZ$3,600)**: `weeklyRentNzd=600.00, hasConsentedPet=no, isDisabilityAssistDog=no, proposedBondNzd=2400.00, proposedAdvanceNzd=1200.00 => maxGeneralBondNzd=2400.00, maxPetBondNzd=0.00, maxTotalBondNzd=2400.00, unlawfulExcessNzd=0.00, maxRentAdvanceNzd=1200.00, maxTotalUpfrontNzd=3600.00` (S1, S3).
2. **Case 2 (NZ$600/wk, consented pet -> general NZ$2,400 + pet NZ$1,200 = NZ$3,600 bond, upfront NZ$4,800)**: `weeklyRentNzd=600.00, hasConsentedPet=yes, isDisabilityAssistDog=no, proposedBondNzd=3600.00, proposedAdvanceNzd=1200.00 => maxGeneralBondNzd=2400.00, maxPetBondNzd=1200.00, maxTotalBondNzd=3600.00, unlawfulExcessNzd=0.00, maxTotalUpfrontNzd=4800.00` (S1, S2).
3. **Case 3 (NZ$600/wk, disability assist dog -> pet bond exempt NZ$0, total bond cap NZ$2,400)**: `weeklyRentNzd=600.00, hasConsentedPet=yes, isDisabilityAssistDog=yes, proposedBondNzd=2400.00 => petBondExemptAssistDog=true, maxPetBondNzd=0.00, maxTotalBondNzd=2400.00, unlawfulExcessNzd=0.00` (S2).
4. **Case 4 (NZ$750/wk, no pet, proposed bond NZ$3,500 > NZ$3,000 cap -> unlawful excess NZ$500)**: `weeklyRentNzd=750.00, hasConsentedPet=no, isDisabilityAssistDog=no, proposedBondNzd=3500.00, proposedAdvanceNzd=1500.00 => maxTotalBondNzd=3000.00, unlawfulExcessNzd=500.00, bondCompliant=false` (S1).
5. **Case 5 (Statutory bond lodgement deadline = 23 working days)**: `lodgementDeadlineWorkingDays=23` (S1).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified NZ Tenancy Services 2026 rental bond cap (4 weeks), pet bond cap (2 weeks, assist dog exempt), and 23 working days lodgement deadline across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found MISMATCH (MED): calc.js matches 4-wk general and 2-wk pet bond caps (Cases 1,2,4) but lacks disability assist dog exemption logic (Case 3) and 23 working days lodgement deadline (Case 5). | S1, S2 |
| 2027-01-01 | antigravity-t2-upgrade | `verified-enacted-in-force` | Fixed Case 3 (`isDisabilityAssistDog` $0 pet bond exemption) and Case 5 (`lodgementDeadlineWorkingDays=23`), added 2-week rent in advance cap audit (s 23 RTA), upgraded to `calculator-kit v1.2` (`v1.1.0-shell`), and verified against 34 independent hand-calculated Oracles. | S1, S2, S3 |
