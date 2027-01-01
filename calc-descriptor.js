'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "nz-rental-bond",
  "revision": "1.1.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "NZ",
    "jurisdiction": "New Zealand (MBIE / Tenancy Services)",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-04-01",
    "authority": "Tenancy Services — Ministry of Business, Innovation and Employment (MBIE), New Zealand",
    "officialUrl": "https://www.tenancy.govt.nz/rent-bond-and-bills/bond/charging-a-bond/",
    "checkedAt": "2027-01-01",
    "timeZone": "Pacific/Auckland",
    "sources": [
      "Tenancy Services (MBIE NZ) — Charging a Bond (s 18 & s 19 Residential Tenancies Act 1986): Maximum 4 weeks' rent general bond and mandatory lodgement within 23 working days of receipt.",
      "Tenancy Services (MBIE NZ) — Pet Bonds (s 18A RTA, effective 1 Dec 2025 & in force 2026): Maximum 2 weeks' rent pet bond for consented pets; disability assist dogs are statutorily exempt ($0 pet bond).",
      "Tenancy Services (MBIE NZ) — Charging Rent (s 23 RTA): Maximum 2 weeks' rent in advance."
    ],
    "exclusions": [
      "Does not calculate calendar public-holiday adjustments for regional anniversary days when counting the 23 working days bond lodgement deadline.",
      "Does not cover commercial tenancies, flatmate agreements outside the Residential Tenancies Act 1986, or Tenancy Tribunal exemplary damages assessments."
    ],
    "assumptions": [
      "All NZD amounts are computed in exact integer cents (1 NZD = 100 cents) with HALF_UP rounding to 2 decimal places.",
      "Disability assist dogs certified under the Dog Control Act 1996 are unconditionally exempt from pet bond charges ($0 pet bond) regardless of landlord pet consent."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "nz-rental-bond-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "nz2026"
    }
  ],
  "format": {
    "currency": "NZD",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "weeklyRentNzd",
      "type": "money",
      "min": "100",
      "max": "5000000",
      "default": "600.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "hasConsentedPet",
      "type": "enum",
      "options": [
        "no",
        "yes"
      ],
      "default": "no",
      "privacy": "private",
      "required": true
    },
    {
      "id": "isDisabilityAssistDog",
      "type": "enum",
      "options": [
        "no",
        "yes"
      ],
      "default": "no",
      "privacy": "private",
      "required": true
    },
    {
      "id": "proposedBondNzd",
      "type": "money",
      "min": "0",
      "max": "50000000",
      "default": "2400.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "proposedAdvanceNzd",
      "type": "money",
      "min": "0",
      "max": "50000000",
      "default": "1200.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "nz2026": {
      "zero": "0",
      "one": "1",
      "two": "2",
      "four": "4",
      "twentyThree": "23",
      "hundred": "100",
      "validYesNoTable": {
        "no": "1",
        "yes": "1"
      },
      "isYesTable": {
        "no": "0",
        "yes": "1"
      }
    }
  },
  "nodes": [
    {
      "id": "guardWeeklyRent",
      "op": "round.clamp",
      "args": [
        "$in.weeklyRentNzd"
      ],
      "hardMin": "100",
      "hardMax": "5000000",
      "errorField": "weeklyRentNzd"
    },
    {
      "id": "guardProposedBond",
      "op": "round.clamp",
      "args": [
        "$in.proposedBondNzd"
      ],
      "hardMin": "0",
      "hardMax": "50000000",
      "errorField": "proposedBondNzd"
    },
    {
      "id": "guardProposedAdvance",
      "op": "round.clamp",
      "args": [
        "$in.proposedAdvanceNzd"
      ],
      "hardMin": "0",
      "hardMax": "50000000",
      "errorField": "proposedAdvanceNzd"
    },
    {
      "id": "petValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validYesNoTable",
        "$in.hasConsentedPet"
      ]
    },
    {
      "id": "guardHasPet",
      "op": "round.clamp",
      "args": [
        "$n.petValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "hasConsentedPet"
    },
    {
      "id": "assistValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validYesNoTable",
        "$in.isDisabilityAssistDog"
      ]
    },
    {
      "id": "guardAssistDog",
      "op": "round.clamp",
      "args": [
        "$n.assistValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "isDisabilityAssistDog"
    },
    {
      "id": "zeroVal",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "hasPetNum",
      "op": "lookup.exact",
      "args": [
        "$p.isYesTable",
        "$in.hasConsentedPet"
      ],
      "requires": [
        "$n.guardHasPet"
      ]
    },
    {
      "id": "hasPetBool",
      "op": "logic.eq",
      "args": [
        "$n.hasPetNum",
        "$p.one"
      ]
    },
    {
      "id": "isAssistNum",
      "op": "lookup.exact",
      "args": [
        "$p.isYesTable",
        "$in.isDisabilityAssistDog"
      ],
      "requires": [
        "$n.guardAssistDog"
      ]
    },
    {
      "id": "isAssistBool",
      "op": "logic.eq",
      "args": [
        "$n.isAssistNum",
        "$p.one"
      ]
    },
    {
      "id": "notAssistDog",
      "op": "logic.not",
      "args": [
        "$n.isAssistBool"
      ]
    },
    {
      "id": "petBondApplies",
      "op": "logic.and",
      "args": [
        "$n.hasPetBool",
        "$n.notAssistDog"
      ]
    },
    {
      "id": "petBondExemptAssistDog",
      "op": "logic.and",
      "args": [
        "$n.hasPetBool",
        "$n.isAssistBool"
      ]
    },
    {
      "id": "maxGeneralBondNzd",
      "op": "math.mulDivRound",
      "args": [
        "$in.weeklyRentNzd",
        "$p.four",
        "$p.one"
      ],
      "requires": [
        "$n.guardWeeklyRent"
      ]
    },
    {
      "id": "twoWeeksRentNzd",
      "op": "math.mulDivRound",
      "args": [
        "$in.weeklyRentNzd",
        "$p.two",
        "$p.one"
      ],
      "requires": [
        "$n.guardWeeklyRent"
      ]
    },
    {
      "id": "maxPetBondNzd",
      "op": "logic.if",
      "args": [
        "$n.petBondApplies",
        "$n.twoWeeksRentNzd",
        "$n.zeroVal"
      ]
    },
    {
      "id": "maxTotalBondNzd",
      "op": "math.add",
      "args": [
        "$n.maxGeneralBondNzd",
        "$n.maxPetBondNzd"
      ]
    },
    {
      "id": "bondDiffRaw",
      "op": "math.sub",
      "args": [
        "$in.proposedBondNzd",
        "$n.maxTotalBondNzd"
      ],
      "requires": [
        "$n.guardProposedBond"
      ]
    },
    {
      "id": "bondOver",
      "op": "logic.gt",
      "args": [
        "$n.bondDiffRaw",
        "$p.zero"
      ]
    },
    {
      "id": "unlawfulExcessNzd",
      "op": "logic.if",
      "args": [
        "$n.bondOver",
        "$n.bondDiffRaw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "bondCompliant",
      "op": "logic.not",
      "args": [
        "$n.bondOver"
      ]
    },
    {
      "id": "maxRentAdvanceNzd",
      "op": "math.add",
      "args": [
        "$n.twoWeeksRentNzd",
        "$p.zero"
      ]
    },
    {
      "id": "advanceDiffRaw",
      "op": "math.sub",
      "args": [
        "$in.proposedAdvanceNzd",
        "$n.maxRentAdvanceNzd"
      ],
      "requires": [
        "$n.guardProposedAdvance"
      ]
    },
    {
      "id": "advanceOver",
      "op": "logic.gt",
      "args": [
        "$n.advanceDiffRaw",
        "$p.zero"
      ]
    },
    {
      "id": "advanceExcessNzd",
      "op": "logic.if",
      "args": [
        "$n.advanceOver",
        "$n.advanceDiffRaw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "advanceCompliant",
      "op": "logic.not",
      "args": [
        "$n.advanceOver"
      ]
    },
    {
      "id": "maxTotalUpfrontNzd",
      "op": "math.add",
      "args": [
        "$n.maxTotalBondNzd",
        "$n.maxRentAdvanceNzd"
      ]
    },
    {
      "id": "totalProposedUpfrontNzd",
      "op": "math.add",
      "args": [
        "$in.proposedBondNzd",
        "$in.proposedAdvanceNzd"
      ],
      "requires": [
        "$n.guardProposedBond",
        "$n.guardProposedAdvance"
      ]
    },
    {
      "id": "totalUnlawfulExcessNzd",
      "op": "math.add",
      "args": [
        "$n.unlawfulExcessNzd",
        "$n.advanceExcessNzd"
      ]
    },
    {
      "id": "allCompliant",
      "op": "logic.and",
      "args": [
        "$n.bondCompliant",
        "$n.advanceCompliant"
      ]
    },
    {
      "id": "proposedBondWeeksBps",
      "op": "math.mulDivRound",
      "args": [
        "$in.proposedBondNzd",
        "$p.hundred",
        "$in.weeklyRentNzd"
      ],
      "requires": [
        "$n.guardWeeklyRent",
        "$n.guardProposedBond"
      ]
    },
    {
      "id": "lodgementDeadlineWorkingDays",
      "op": "math.add",
      "args": [
        "$p.twentyThree",
        "$p.zero"
      ],
      "requires": [
        "$n.guardWeeklyRent"
      ]
    }
  ],
  "outputs": [
    {
      "id": "maxGeneralBondNzd",
      "ref": "$n.maxGeneralBondNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "maxPetBondNzd",
      "ref": "$n.maxPetBondNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "maxTotalBondNzd",
      "ref": "$n.maxTotalBondNzd",
      "type": "money",
      "primary": true
    },
    {
      "id": "unlawfulExcessNzd",
      "ref": "$n.unlawfulExcessNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "maxRentAdvanceNzd",
      "ref": "$n.maxRentAdvanceNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "advanceExcessNzd",
      "ref": "$n.advanceExcessNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "maxTotalUpfrontNzd",
      "ref": "$n.maxTotalUpfrontNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalProposedUpfrontNzd",
      "ref": "$n.totalProposedUpfrontNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalUnlawfulExcessNzd",
      "ref": "$n.totalUnlawfulExcessNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "proposedBondWeeksBps",
      "ref": "$n.proposedBondWeeksBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "lodgementDeadlineWorkingDays",
      "ref": "$n.lodgementDeadlineWorkingDays",
      "type": "integer",
      "primary": false
    },
    {
      "id": "petBondApplies",
      "ref": "$n.petBondApplies",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "petBondExemptAssistDog",
      "ref": "$n.petBondExemptAssistDog",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "bondCompliant",
      "ref": "$n.bondCompliant",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "advanceCompliant",
      "ref": "$n.advanceCompliant",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "allCompliant",
      "ref": "$n.allCompliant",
      "type": "boolean",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
