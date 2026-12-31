# LAW-SPEC: New Zealand 2026 Residential Tenancy Bond & Pet Bond Caps (`nz-rental-bond`)

## 1. Metadata & Effective Window
- **App Slug**: `nz-rental-bond`
- **Jurisdiction**: New Zealand (NZ — MBIE / Tenancy Services)
- **Statute / Scheme**: Residential Tenancies Act 1986 & Pet Bond Amendments — Max 4 Weeks General Bond, Max 2 Weeks Pet Bond (Excludes Disability Assist Dogs), & 23 Working Days Mandatory Lodgement
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-04-01`
- **Currency & Rounding**: NZD (NZ$); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Tenancy Services (MBIE New Zealand) | Charging a Bond — Maximum 4 Weeks' Rent & 23 Working Days Lodgement Deadline | https://www.tenancy.govt.nz/rent-bond-and-bills/bond/charging-a-bond/ |
| S2 | Tenancy Services (MBIE New Zealand) | Pet Bonds — Maximum 2 Weeks' Rent & Disability Assist Dog Exemption | https://www.tenancy.govt.nz/rent-bond-and-bills/bond/pet-bonds/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `weeklyRentNzd` | number | `> 0` | `600` | Weekly contractual residential rent in NZD. |
| `hasConsentedPet` | boolean | `true` \| `false` | `false` | Landlord consented to a pet (other than a disability assist dog). |
| `isDisabilityAssistDog` | boolean | `true` \| `false` | `false` | Disability assist dogs are statutorily exempt from pet bond charges. |
| `proposedBondNzd` | number | `>= 0` | `2400` | Bond amount requested by landlord to audit against statutory cap. |

### 3.2 Core Statutory Constants (2026, S1, S2)
1. **General Bond Cap**: **`4 × weeklyRentNzd`**.
2. **Pet Bond Cap**: **`2 × weeklyRentNzd`** if `hasConsentedPet && !isDisabilityAssistDog` (else `0`); max combined bond = `6 × weeklyRentNzd`.
3. **Lodgement Deadline**: **`23 working days`** from receipt to lodge with Tenancy Services.

### 3.3 Exact Calculation Algorithm
```text
maxGeneralBondNzd = round2(weeklyRentNzd * 4)
maxPetBondNzd = (hasConsentedPet and not isDisabilityAssistDog) ? round2(weeklyRentNzd * 2) : 0
maxTotalBondNzd = round2(maxGeneralBondNzd + maxPetBondNzd)
unlawfulExcessNzd = round2(max(0, proposedBondNzd - maxTotalBondNzd))
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (NZ$600/wk, no pet -> max general NZ$2,400, pet NZ$0, total NZ$2,400)**: `weeklyRentNzd=600, hasConsentedPet=false, maxGeneralBondNzd=2400, maxPetBondNzd=0, maxTotalBondNzd=2400` (S1).
2. **Case 2 (NZ$600/wk, consented pet -> general NZ$2,400 + pet NZ$1,200 = NZ$3,600)**: `weeklyRentNzd=600, hasConsentedPet=true, isDisabilityAssistDog=false, maxTotalBondNzd=3600` (S1, S2).
3. **Case 3 (NZ$600/wk, disability assist dog -> pet bond exempt NZ$0, total NZ$2,400)**: `weeklyRentNzd=600, hasConsentedPet=true, isDisabilityAssistDog=true, maxPetBondNzd=0, maxTotalBondNzd=2400` (S2).
4. **Case 4 (NZ$750/wk, no pet, proposed NZ$3,500 > NZ$3,000 cap -> unlawful excess NZ$500)**: `weeklyRentNzd=750, hasConsentedPet=false, proposedBondNzd=3500, maxTotalBondNzd=3000, unlawfulExcessNzd=500` (S1).
5. **Case 5 (Statutory bond lodgement deadline = 23 working days)**: `lodgementDeadlineWorkingDays=23` (S1).

## 5. Uncertainties & Open Questions
- Runtime audit (`MISMATCH`, `MED`): `calc.js` (lines 6-7, 133-140) matches Cases 1, 2, 4 (4-week general `$2,400`, 2-week pet `$1,200`, `$3,000` cap with `$500` excess), but lacks `isDisabilityAssistDog` exemption logic for Case 3 and omits the 23 working days lodgement deadline for Case 5.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified NZ Tenancy Services 2026 rental bond cap (4 weeks), pet bond cap (2 weeks, assist dog exempt), and 23 working days lodgement deadline across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found MISMATCH (MED): calc.js matches 4-wk general and 2-wk pet bond caps (Cases 1,2,4) but lacks disability assist dog exemption logic (Case 3) and 23 working days lodgement deadline (Case 5). | S1, S2 |
