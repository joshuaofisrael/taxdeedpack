export type CountySection = {
  h2: string;
  paragraphs?: string[];
  items?: string[];
};

export type CountyLink = { href: string; label: string };

export type CountyFaq = { q: string; a: string };

export type CountyPage = {
  slug: string;
  county: string;
  indexLine: string;
  description: string;
  lede: string;
  sections: CountySection[];
  links: CountyLink[];
  faqs: CountyFaq[];
};

const STATUTE: CountyLink = {
  href: "https://www.flsenate.gov/Laws/Statutes/2025/197.542",
  label: "Florida Statutes section 197.542, sale at public auction",
};

export const countyPages: CountyPage[] = [
  {
    slug: "pasco-county-fl",
    county: "Pasco",
    indexLine: "Online Thursday sales, monthly as necessary, at 10:00 a.m.",
    description:
      "Standing Pasco County, Florida tax deed sale rules from the Clerk: Thursday online sales, deposit, ACH timing, and payment cutoffs. The dated sale record is separate.",
    lede:
      "Pasco County tax deed sales are online. The Clerk posts the list and the deposit rules. Use this page for those standing rules, and use the dated sale record for one published date.",
    sections: [
      {
        h2: "Where and when sales are held",
        items: [
          "Sales are online at pasco.realtaxdeed.com.",
          "The Clerk holds tax deed sales on Thursdays, monthly as necessary, starting at 10:00 a.m., and posts a sale list online.",
          "Register on the auction site and place a deposit before the sale.",
          "The Clerk and RealAuction state they are not responsible for the quality or accuracy of information on the auction site.",
        ],
      },
      {
        h2: "Deposit",
        items: [
          "At least 5% of the estimated high bid or $200, whichever is greater, for each item you expect to win. The deposit is applied to the final bid.",
          "The deposit must be on hand before the sale starts.",
          "An ACH deposit needs five full business days to settle and must clear before the sale starts.",
          "Cash or a cashier's check can be delivered to the East Pasco Government Center at 14236 6th Street, Suite 201, Dade City, or the West Pasco Government Center at 8731 Citizens Drive, New Port Richey. Create the auction login first. A cashier's check should be no more than six months old. The Clerk deadline for that delivery is 9:00 a.m. Eastern on sale day.",
        ],
      },
      {
        h2: "Balance and fees",
        items: [
          "The balance, recording fees, and documentary stamps at $0.70 per $100 are due by wire, a transfer from the auction deposit account, cash, or a cashier's check.",
          "ACH, split payments, personal checks, and business checks are not accepted for the bid.",
          "Wires are due by 4:00 p.m. on sale day. All payments must be received before 10:00 a.m. Eastern the next business day.",
        ],
      },
    ],
    links: [
      { href: "https://www.pascoclerk.com/201/Tax-Deed-Sales", label: "Pasco County Clerk tax deed sales page" },
      { href: "https://pascoclerk.com/204/Fees-Costs", label: "Pasco County Clerk tax deed fees and costs" },
      { href: "https://app.pascoclerk.com/public-sup-svcs-tax-deed-info.asp", label: "Pasco County Clerk public tax deed information" },
      { href: "https://pasco.realtaxdeed.com", label: "Pasco online tax deed auction site" },
      STATUTE,
    ],
    faqs: [
      {
        q: "What deposit does Pasco County require before a tax deed sale?",
        a: "The Clerk requires at least 5% of the estimated high bid or $200, whichever is greater, for each item, on deposit before the sale starts. An ACH deposit needs five full business days to settle.",
      },
      {
        q: "Does this page list the next Pasco County sale?",
        a: "No. A later date is not verified here. Check the Clerk sale list. The dated record linked on this page is one published date, and it does not report results.",
      },
    ],
  },
  {
    slug: "osceola-county-fl",
    county: "Osceola",
    indexLine: "Online sales. The cited notices used 11:00 a.m. A standing weekday is not stated here.",
    description:
      "Standing Osceola County, Florida tax deed sale rules from the Clerk: online auction, deposit deadline the day before, and the 24 hour balance rule.",
    lede:
      "Osceola County tax deed sales are online only. The Clerk sets the deposit deadline the day before the sale. This page keeps those rules apart from any one date.",
    sections: [
      {
        h2: "Where sales are held",
        items: [
          "Sales are online only at osceola.realtaxdeed.com.",
          "The November 10, 2026 notices set 11:00 a.m. A standing weekday for every Osceola sale is not stated on this page.",
          "The Clerk office address cited on the sale record is 2 Courthouse Square, Kissimmee, Florida 34741. Phone (407) 742 3500.",
          "Each cited notice said the property is sold subject to any additional outstanding taxes.",
        ],
      },
      {
        h2: "Deposit",
        items: [
          "Register on the auction site, then submit the deposit to the Clerk by 3:00 p.m. on the day before the sale.",
          "Accepted deposit forms cited on the Clerk page: cash, with a federal limit of $10,000 per person, a cashier's check from a U.S. bank, or ACH.",
          "The winning bidder deposit is nonrefundable and is at least 5% of the final bid or $200, whichever is greater. It must be settled in the Clerk account at the time of the sale.",
          "A bid is not valid if the deposit was not posted by the 3:00 p.m. deadline.",
        ],
      },
      {
        h2: "Balance and fees",
        items: [
          "The balance of the high bid, the recording fee, and state documentary stamps of $0.70 per $100 of the bid are due within 24 hours after the sale.",
          "The payment form cited is cash or a cashier's check from a U.S. bank, in U.S. dollars.",
        ],
      },
    ],
    links: [
      { href: "https://osceolaclerk.com/tax-deeds/", label: "Osceola Clerk tax deed records and sales page" },
      { href: "https://www.osceola.realtaxdeed.com", label: "Osceola online tax deed auction site" },
      { href: "https://www.property-appraiser.org", label: "Osceola County Property Appraiser" },
      STATUTE,
    ],
    faqs: [
      {
        q: "When is the Osceola County deposit due?",
        a: "The Clerk page cited on the dated record requires the deposit by 3:00 p.m. on the day before the sale. A bid is not valid if that deposit was not posted.",
      },
      {
        q: "Does this page list the next Osceola County sale?",
        a: "No. A later date is not verified here. Check the auction site. This page does not report sale results.",
      },
    ],
  },
  {
    slug: "seminole-county-fl",
    county: "Seminole",
    indexLine: "Online sales. The cited notices did not state a deposit amount.",
    description:
      "Standing Seminole County, Florida tax deed sale rules from the Clerk and the published notices: online auction, fees at the sale, and the 24 hour balance rule. Deposit amount is not stated in those notices.",
    lede:
      "Seminole County tax deed sales are online. The notices we cited spell out the balance and the fees. They do not state a bidder deposit. Check the auction site for that rule before you bid.",
    sections: [
      {
        h2: "Where sales are held",
        items: [
          "Sales are online at seminole.realtaxdeed.com. Case files are on the Clerk RealTDM site.",
          "The Clerk of the Circuit Court and Comptroller is responsible for tax deed sales under Florida Statutes chapter 197.",
          "A tax certificate holder applies through the Tax Collector. No court case is filed.",
          "The November 12, 2026 notices set 9:00 a.m. and allowed any subsequently scheduled sale date. A standing weekday for every Seminole sale is not stated on this page.",
          "Mailing address cited: Post Office Box 8099, Sanford, FL 32772. Tax deed questions for older files: (407) 665 4300.",
        ],
      },
      {
        h2: "Payment rules from the published notices",
        items: [
          "The winning bidder pays the sale fee, deed documentary stamp taxes, and recording fees at the sale.",
          "Full payment of the highest bid is due within 24 hours after the sale.",
          "The payment form cited is cash or a guaranteed instrument, payable to the Seminole County Clerk of the Circuit Court and Comptroller.",
          "The notices do not state a bidder deposit amount or a deposit deadline. Check the auction site before you bid.",
        ],
      },
    ],
    links: [
      { href: "https://www.seminoleclerk.org/tax-deed-sales/", label: "Seminole Clerk tax deed sales page" },
      { href: "https://seminole.realtaxdeed.com/", label: "Seminole online tax deed auction site and calendar" },
      { href: "https://seminole.realtdm.com/public/cases/list", label: "Seminole tax deed case files" },
      { href: "https://www.scpafl.org", label: "Seminole County Property Appraiser" },
      STATUTE,
    ],
    faqs: [
      {
        q: "What deposit does Seminole County require?",
        a: "The notices cited on the dated sale record do not state a bidder deposit amount or deadline. Check seminole.realtaxdeed.com before you bid. This page does not guess a figure.",
      },
      {
        q: "When is the Seminole County balance due?",
        a: "The cited notices require full payment of the highest bid within 24 hours after the sale, in cash or a guaranteed instrument.",
      },
    ],
  },
  {
    slug: "volusia-county-fl",
    county: "Volusia",
    indexLine: "Online sales at 9:00 a.m. Eastern. No cash since January 1, 2022.",
    description:
      "Standing Volusia County, Florida tax deed sale rules from the Clerk: online sales at 9:00 a.m. Eastern, deposit methods, and the noon balance deadline. No cash.",
    lede:
      "Volusia County tax deed sales are online at 9:00 a.m. Eastern. The Clerk separates ACH, wire, and check deposit cutoffs. Cash is not accepted for the deposit or the balance.",
    sections: [
      {
        h2: "Where sales are held",
        items: [
          "Sales are online at volusia.realtaxdeed.com.",
          "The Clerk runs sales at 9:00 a.m. Eastern.",
          "Each item is auctioned in certificate number order and sold to the highest bidder.",
          "Each sale is advertised once a week for four consecutive weeks in The West Volusia Beacon.",
          "Office cited: Volusia County Courthouse, 101 N. Alabama Avenue, Room C119, DeLand. Phone (386) 736 5919.",
          "The opening bid is the sum of outstanding tax certificates, delinquent taxes paid, fees, costs, and interest. It can change without notice.",
          "A certificate can drop off when the owner redeems. The Clerk says redemption can happen until full payment from the high bidder is received.",
        ],
      },
      {
        h2: "Deposit",
        items: [
          "ACH, meaning an electronic check, is due no later than 4 full working days before the sale.",
          "A wire is due by 2:00 p.m. Eastern on the business day before the sale.",
          "A cashier's check or money order must be delivered to Room C119 by 2:00 p.m. Eastern on the business day before the sale.",
          "The winning deposit is nonrefundable. It is 5% of the final bid or $200, whichever is greater, at the time of sale.",
          "The Clerk has not accepted cash for deposits, bids, or final payment since January 1, 2022.",
        ],
      },
      {
        h2: "Balance and fees",
        items: [
          "The balance, recording fee, documentary stamps at $0.70 per $100, and a deposit registry fee are due by wire, cashier's check, money order, or deposit balance.",
          "Payment is due within 24 hours and no later than 12:00 p.m. Eastern the next business day.",
          "If full payment is late, the deposit is forfeited. The Clerk states there is no exception.",
          "Bidders register on the auction site for a username and password.",
          "The Clerk states the tax deed grantee is entitled to immediate possession under Florida Statutes section 197.562, and does not warrant the accuracy of posted sale data.",
        ],
      },
    ],
    links: [
      { href: "https://www.clerk.org/tax-deeds.aspx", label: "Volusia Clerk tax deeds page and FAQ" },
      { href: "https://www.volusia.realtaxdeed.com", label: "Volusia online tax deed auction site" },
      { href: "https://vcpa.vcgov.org", label: "Volusia County Property Appraiser" },
      { href: "https://www.flsenate.gov/Laws/Statutes/2025/197.562", label: "Florida Statutes section 197.562" },
      STATUTE,
    ],
    faqs: [
      {
        q: "Does Volusia County accept cash at a tax deed sale?",
        a: "No. The Clerk page cited on the dated record says cash has not been accepted for deposits, bids, or final payment since January 1, 2022.",
      },
      {
        q: "When is the Volusia County balance due?",
        a: "Within 24 hours, and no later than 12:00 p.m. Eastern the next business day. Late payment forfeits the deposit.",
      },
    ],
  },
  {
    slug: "pinellas-county-fl",
    county: "Pinellas",
    indexLine: "Online sales that start at 11:00 a.m. Balance due within 24 hours of the advertised time.",
    description:
      "Standing Pinellas County, Florida tax deed sale rules from the Clerk: online sales at 11:00 a.m., the $200 or 5% deposit, and the 24 hour balance rule.",
    lede:
      "Pinellas County tax deed sales are online and start at 11:00 a.m. The Clerk info card states the deposit and the 24 hour payment window. A standing weekday for every sale is not stated on this page.",
    sections: [
      {
        h2: "Where sales are held",
        items: [
          "Sales are online at pinellas.realtaxdeed.com, which also carries the auction calendar.",
          "The Clerk starts online tax deed sales at 11:00 a.m.",
          "A standing weekday for every Pinellas sale is not stated on this page.",
          "Tax deed information line: (727) 464 3424.",
          "Clerk fees cited on the info card: $60 to process a tax deed application, a 3% registry fee on the first $500 received into the court registry, and 1.5% on each subsequent $100.",
          "The Tax Collector states an owner can stop a tax deed by paying all taxes due, interest, and fees, and that it takes 3 to 6 months from a tax deed application for a property to reach auction.",
          "Tax certificate questions: (727) 464 7777. Property data: the Property Appraiser site or (727) 464 3207.",
        ],
      },
      {
        h2: "Deposit and payment",
        items: [
          "Deposit $200 or 5% of the highest bid, whichever is greater, for each property, before the sale opens.",
          "The notices say the deposit is nonrefundable and must be deposited before the sale under Florida Statutes section 197.542(2).",
          "The deposit is applied toward the high bid.",
          "The balance of the bid plus associated fees is due within 24 hours from the advertised time of the sale.",
          "If payment is late, the deposit is nonrefundable and the bidder may be barred from tax deed sales for one year.",
          "All sales are final. The Clerk issues no refunds for sold properties.",
        ],
      },
    ],
    links: [
      { href: "https://www.mypinellasclerk.org/Portals/0/Info%20Cards/TaxDeedSales.pdf", label: "Pinellas Clerk tax deed sales info card" },
      { href: "https://www.pinellas.realtaxdeed.com", label: "Pinellas online tax deed auction site and calendar" },
      { href: "https://taxdeedsales.mypinellasclerk.org/", label: "Pinellas Clerk tax deed case search" },
      { href: "https://www.pcpao.org", label: "Pinellas County Property Appraiser" },
      { href: "https://pinellastaxcollector.gov/property-tax/tax-certificate-and-tax-deed/", label: "Pinellas Tax Collector tax certificate and tax deed page" },
      STATUTE,
    ],
    faqs: [
      {
        q: "What is the Pinellas County tax deed deposit?",
        a: "The Clerk info card states $200 or 5% of the highest bid, whichever is greater, for each property, before the sale. The notices call that deposit nonrefundable.",
      },
      {
        q: "Does this page list the next Pinellas County sale?",
        a: "No. A later date is not verified here. Check the auction calendar. This page does not report sale results.",
      },
    ],
  },
  {
    slug: "polk-county-fl",
    county: "Polk",
    indexLine: "Online sales on the third Thursday at 9:30 a.m., or the third Wednesday if that Thursday is a holiday.",
    description:
      "Standing Polk County, Florida tax deed sale rules from the Clerk: third Thursday online sales, deposit, and the 11 a.m. balance deadline. The next calendar date is not confirmed here.",
    lede:
      "Polk County tax deed sales are online. The Clerk states a third Thursday schedule. This page repeats that rule and does not turn it into a confirmed later date.",
    sections: [
      {
        h2: "Where and when sales are held",
        items: [
          "Sales are online only at polk.realtaxdeed.com.",
          "Sales are held on the third Thursday of each month at 9:30 a.m. If that Thursday is a holiday, the sale moves to the third Wednesday.",
          "This page does not convert that rule into a confirmed later calendar date. Check the auction calendar.",
          "Bid increments are $100 or more.",
          "The opening bid includes amounts required to redeem other certificates or taxes that became delinquent after the application, so it can change without notice.",
          "The owner can redeem until the high bidder pays in full.",
        ],
      },
      {
        h2: "Deposit and payment",
        items: [
          "Register online for a bidder number and put money in the account before the sale in order to bid.",
          "The winning deposit is 5% of the final bid or $200, whichever is greater. It is deducted immediately after the parcel sells, and it is nonrefundable.",
          "The bid less the deposit, plus recording fees and documentary stamps, is due by cashier's check, certified check, cash, or wire, payable to the Clerk of Court.",
          "The deadline cited is 11 a.m. the following business day, or within 24 hours of the sale.",
          "If the bidder defaults, the deposit is kept and applied to the cost of advertising the sale again. The cited bans are 90 days for a first default, one year for a second, and permanent for a third.",
          "Reinstatement after a first or second default needs a notarized request form. The form is on the Clerk site.",
        ],
      },
      {
        h2: "What the Clerk says you are buying",
        items: [
          "The property is sold on the legal description in the current tax roll, and the deed is issued with that description.",
          "The sale is subject to any unpaid governmental judgments or liens.",
          "There are no warranties or representations as to title or the condition of any improvements.",
          "The Clerk website data is offered without warranty and is not legal advice.",
        ],
      },
    ],
    links: [
      { href: "https://www.polkclerkfl.gov/189/Tax-Deeds", label: "Polk County Clerk tax deeds page" },
      { href: "https://polk.realtaxdeed.com", label: "Polk online tax deed auction site" },
      { href: "https://www.polkpa.org", label: "Polk County Property Appraiser" },
      STATUTE,
    ],
    faqs: [
      {
        q: "Which day does Polk County hold tax deed sales?",
        a: "The Clerk page says the third Thursday of each month at 9:30 a.m. If that Thursday is a holiday, the sale moves to the third Wednesday. Confirm the live calendar. This page does not publish a calculated future date as a confirmed sale.",
      },
      {
        q: "What happens if a Polk County high bidder does not pay?",
        a: "The Clerk says the deposit is kept and applied to advertising the sale again. The cited bans are 90 days, then one year, then permanent.",
      },
    ],
  },
  {
    slug: "orange-county-fl",
    county: "Orange",
    indexLine: "Online sales run by the Comptroller. Wire the deposit by 4:00 p.m. the day before.",
    description:
      "Standing Orange County, Florida tax deed sale rules from the Comptroller: online only sales, the wire deposit, and the 24 hour balance rule.",
    lede:
      "Orange County tax deed sales are run by the Comptroller, not the Clerk of Courts. Bidding is online only, and the deposit is a wire that must arrive the day before.",
    sections: [
      {
        h2: "Where sales are held",
        items: [
          "The Orange County Comptroller runs the sale, not the Clerk of Courts.",
          "Sales are online only at orange.realtaxdeed.com.",
          "The November 5, 2026 sale was scheduled for 10:00 a.m. Eastern. A standing weekday for every Orange sale is not stated on this page.",
          "Auction help line cited on the Comptroller FAQ: 877 361 7325.",
          "In person payment office: 109 East Church Street, Suite 300, Orlando, Florida 32801.",
        ],
      },
      {
        h2: "Deposit",
        items: [
          "Register on the auction site, then wire at least $200 or 5% of the highest bid you intend to place, whichever is greater.",
          "Bidding is limited to funds on deposit.",
          "The cited deadline is 4:00 p.m. on the day before the auction.",
          "When bidding on a certificate ends, $200 or 5% of the high bid, whichever is greater, is pulled from the deposit account.",
        ],
      },
      {
        h2: "Balance and default",
        items: [
          "Create an invoice on the auction site and pay the exact balance by wire, or pay in person by cashier's check, money order, or cash.",
          "Recording fees and documentary stamps are also due.",
          "Deposit funds cannot be used to pay the balance.",
          "The balance is due within 24 hours of the winning bid.",
          "If the sale is not paid, it is void, the property is advertised again once, the deposit is forfeited, and the bidder is banned for at least one year.",
          "Leftover deposit balances can stay for later sales. Refunds are by Comptroller check on request.",
        ],
      },
    ],
    links: [
      { href: "https://www.occompt.com/191/Tax-Deed-Sales", label: "Orange County Comptroller tax deed sales page" },
      { href: "https://www.occompt.com/194/Tax-Deed-Sales-FAQ", label: "Comptroller tax deed sales FAQ" },
      { href: "https://orange.realtaxdeed.com", label: "Orange online tax deed auction site" },
      { href: "https://www.ocpafl.org", label: "Orange County Property Appraiser" },
      STATUTE,
    ],
    faqs: [
      {
        q: "Who runs Orange County tax deed sales?",
        a: "The Orange County Comptroller. The sales are online only through the auction site named on the Comptroller page.",
      },
      {
        q: "Can the Orange County deposit pay the balance?",
        a: "No. The Comptroller FAQ says deposit funds cannot pay the balance. The balance is a separate wire, or an in person payment, within 24 hours of the winning bid.",
      },
    ],
  },
  {
    slug: "sarasota-county-fl",
    county: "Sarasota",
    indexLine: "Online sales Monday through Friday, excluding holidays, at 9:00 a.m. Eastern.",
    description:
      "Standing Sarasota County, Florida tax deed sale rules from the Clerk: weekday online auctions, the deposit before the sale, and the balance deadline in the winning email.",
    lede:
      "Sarasota County runs tax deed auctions online on weekdays. The deposit has to be in the account before the auction starts. The balance deadline is in the winning confirmation email.",
    sections: [
      {
        h2: "Where and when sales are held",
        items: [
          "Sales are online at sarasota.realtaxdeed.com.",
          "The Clerk runs tax deed auctions online Monday through Friday, excluding holidays, beginning at 9:00 a.m. Eastern.",
          "Scheduled sales are listed on the auction calendar by case number.",
          "Contact cited on the Clerk FAQ: (941) 861 7400, P.O. Box 3079, Sarasota, FL 34230.",
          "Properties are sold as is. Diligence belongs to the bidder. Auctions can be canceled or postponed.",
        ],
      },
      {
        h2: "Deposit",
        items: [
          "Register for an online auction account.",
          "Deposit the greater of 5% of the maximum bid when the bid is over $4,000, or $200 when the bid is up to $4,000, for each property you intend to win.",
          "The deposit must be in the account before the auction starts. The Clerk cannot guarantee same morning processing.",
          "The deposit is applied to the total cost of the purchase.",
        ],
      },
      {
        h2: "Balance",
        items: [
          "The balance is due by the date and time in the winning confirmation email.",
          "Florida Statutes section 197.542 sets 24 hours, excluding weekends and legal holidays, including documentary stamp tax and recording fees.",
          "Wire transfer is the method the Clerk suggests.",
          "A missed payment forfeits the deposit, and the bidder may be barred from later auctions. The sale is advertised again.",
          "Funds for a bidder who does not win can stay in the account or be refunded on request. Refunds are not automatic.",
        ],
      },
    ],
    links: [
      { href: "https://www.sarasotaclerk.com/Home-and-Property/Tax-Deeds/Tax-Deed-Auctions", label: "Sarasota Clerk tax deed auctions page" },
      { href: "https://www.sarasotaclerk.com/Home-and-Property/Tax-Deeds/Tax-Deed-Auctions/Tax-Deed-Auction-FAQs", label: "Sarasota Clerk tax deed auction FAQs" },
      { href: "https://www.sarasota.realtaxdeed.com", label: "Sarasota online tax deed auction site and calendar" },
      { href: "https://www.sc-pa.com", label: "Sarasota County Property Appraiser" },
      STATUTE,
    ],
    faqs: [
      {
        q: "What days does Sarasota County hold tax deed auctions?",
        a: "The Clerk page says online Monday through Friday, excluding holidays, beginning at 9:00 a.m. Eastern. The calendar lists each case. This page does not add a date that the calendar has not shown.",
      },
      {
        q: "When is the Sarasota County balance due?",
        a: "By the date and time in the winning confirmation email. The statute cited by the Clerk also sets 24 hours, excluding weekends and legal holidays.",
      },
    ],
  },
  {
    slug: "marion-county-fl",
    county: "Marion",
    indexLine: "Online sales. Deposit is due the Monday before the sale. The Clerk does not give a street address.",
    description:
      "Standing Marion County, Florida tax deed sale rules from the Clerk information sheet: online auction, Monday deposit cutoff, and the 24 hour balance rule.",
    lede:
      "Marion County tax deed sales are online. The Clerk information sheet sets the deposit for the Monday before the sale and does not provide a street address. Read the legal description.",
    sections: [
      {
        h2: "Where sales are held",
        items: [
          "Sales are online at marion.realtaxdeed.com.",
          "The December 9, 2026 notices set a start of 9:00 a.m. E.S.T. A standing weekday for every Marion sale is not stated on this page.",
          "The Clerk does not provide a street address. The legal description on the certificate is the basis for the application.",
          "Office cited: first floor, Room 125. Phone (352) 671 5648.",
          "Notice is published in the Voice of South Marion once a week for four consecutive weeks, and the sale is at least 30 days after first publication, under Florida Statutes section 197.512.",
          "The opening bid includes delinquent taxes, penalties, advertising charges, tax search costs, and fees paid by the applicant, plus certificates sold after the application, omitted taxes, and current taxes.",
          "Items marked REDEEM, REMOVE, or RESCHED in the Clerk search by sale date are not sold on that date.",
        ],
      },
      {
        h2: "Deposit",
        items: [
          "$200 or 5% of the anticipated high bid, whichever is greater, per property. The sheet states $200 for bids up to $4,000.",
          "The deposit is set up in the auction account by the Monday before the sale.",
          "Methods cited: wire transfer, and the sheet includes a $6 wire fee, cashier's check, certified check, or money order. No personal checks.",
          "The winning deposit is $200 or 5% of the bid, whichever is greater. It is locked in the account and it is nonrefundable.",
        ],
      },
      {
        h2: "Balance and what you are buying",
        items: [
          "The balance, recording fees, and documentary stamp fees are due within 24 hours after the auction.",
          "Methods cited: certified check, wire transfer plus the $6 fee, or cashier's check. No personal checks, business checks, trustee account checks, or credit cards.",
          "Foreclosure deposits are kept separate from tax deed accounts. An existing RealAuction foreclosure registration does not need a new registration.",
          "Under Florida Statutes section 197.542(2), the Clerk may refuse the bid of anyone who previously bid and did not honor it. The Clerk sheet says Marion enforces this.",
          "Properties are sold as is, buyer beware, with no warranty as to title, liens, access, zoning, improvements, or utilities.",
          "Governmental liens not satisfied in full from surplus survive the tax deed, and the land is sold subject to current taxes.",
        ],
      },
    ],
    links: [
      { href: "https://www.marioncountyclerk.org/departments/records-recording/tax-deeds-and-lands-available-for-taxes/tax-deed-sales/", label: "Marion County Clerk tax deed sales page" },
      { href: "https://www.marioncountyclerk.org/uploads/2026/03/2026-Information-Sheet.pdf", label: "Marion County Clerk 2026 tax deed information sheet" },
      { href: "https://marion.realtaxdeed.com", label: "Marion online tax deed auction site" },
      { href: "https://www.pa.marion.fl.us", label: "Marion County Property Appraiser" },
      { href: "https://www.flsenate.gov/Laws/Statutes/2025/197.512", label: "Florida Statutes section 197.512" },
      STATUTE,
    ],
    faqs: [
      {
        q: "Does Marion County publish a street address for the tax deed parcel?",
        a: "No. The Clerk information sheet says the address is not provided. The legal description on the certificate is the basis for the application.",
      },
      {
        q: "When is the Marion County deposit due?",
        a: "By the Monday before the sale, in the auction account. The sheet states $200 or 5% of the anticipated high bid, whichever is greater, per property.",
      },
    ],
  },
  {
    slug: "brevard-county-fl",
    county: "Brevard",
    indexLine: "Online sales at brevard.realforeclose.com. Balance by noon the next business day. Start time is not verified here.",
    description:
      "Standing Brevard County, Florida tax deed sale rules from the Clerk FAQ: online auction, deposit, noon balance deadline, and the 3:00 p.m. cancellation rule.",
    lede:
      "Brevard County tax deed sales are online. The Clerk FAQ states the deposit, the noon balance deadline, and what happens if payment is late. The start time is not verified on this page.",
    sections: [
      {
        h2: "Where sales are held",
        items: [
          "Sales are online at brevard.realforeclose.com.",
          "The start time is not verified on this page. Check the auction calendar.",
          "Sale information is published in The Weekly Eagle.",
          "The opening bid is costs advanced by the applicant, plus interest through the month of the sale, and any new taxes for the current year. For a homestead, half of the last assessed value is added.",
          "Case files with a sale date on or after December 17, 2020 are viewable in RealTDM Public.",
          "Tax deed clerks: taxdeedclerks@brevardclerk.us. Main line (321) 637 5413.",
          "If the delinquent taxes are paid before the sale starts, the property is not offered.",
        ],
      },
      {
        h2: "Deposit",
        items: [
          "$200 or 5% of the bid, whichever is greater, per property, in the auction account before you bid.",
          "Certified funds cited on the FAQ: cash, cashier's check, money order, credit card, or wire.",
          "The winning deposit is deducted right after the sale. It is nonrefundable and it is applied to the price.",
        ],
      },
      {
        h2: "Balance and title",
        items: [
          "Create a payment batch on the auction site, then pay at a Clerk office in Titusville, Merritt Island, Viera, Melbourne, or Palm Bay.",
          "Credit cards are accepted in person only, with a convenience fee.",
          "The balance is due by noon the next business day.",
          "If payment is not received by 3:00 p.m., the sale is canceled and advertised again under Florida Statutes section 197.542(2). The deposit goes toward the cost of resetting the sale.",
          "Recording fees and documentary stamps are paid with the balance. Amounts are shown when the batch is created.",
          "The Clerk issues the tax deed in the week after the auction. That does not guarantee clear title.",
          "Governmental liens and judgments survive and are paid as far as possible from overbid money. Any amount not paid in full survives.",
          "Properties are sold as is, buyer beware. The Clerk cannot give legal advice on liens that remain.",
          "A bidder who does not pay may have future bids refused.",
        ],
      },
    ],
    links: [
      { href: "https://www.brevardclerk.us/tax-deed-sales", label: "Brevard County Clerk tax deed sales list" },
      { href: "https://www.brevardclerk.us/services/clerk-services/property-sales/tax-deeds-auctions/", label: "Brevard County Clerk tax deeds and auctions page" },
      { href: "https://www.brevardclerk.us/services/clerk-services/property-sales/tax-deeds-auctions/tax-deed-sales-faqs/", label: "Brevard County Clerk tax deed sales FAQ" },
      { href: "https://brevard.realforeclose.com", label: "Brevard online auction site" },
      STATUTE,
    ],
    faqs: [
      {
        q: "What time do Brevard County tax deed sales start?",
        a: "The start time is not verified on this page. Check the auction calendar on brevard.realforeclose.com.",
      },
      {
        q: "What if the Brevard County balance is late?",
        a: "The Clerk FAQ says that if payment is not received by 3:00 p.m., the sale is canceled and advertised again. The deposit goes toward the cost of resetting the sale.",
      },
    ],
  },
  {
    slug: "gulf-county-fl",
    county: "Gulf",
    indexLine: "In person sales in the Port St. Joe courthouse lobby, starting at 11:00 a.m. Eastern.",
    description:
      "Standing Gulf County, Florida tax deed sale rules from the Clerk: in person lobby auctions, a five percent deposit in cash or certified funds, and buyer beware.",
    lede:
      "Gulf County tax deed sales are in person. Bring the deposit with you. The Clerk does not hold escrow accounts, and bidders cannot leave the courthouse to get the funds.",
    sections: [
      {
        h2: "Where sales are held",
        items: [
          "Auctions are in person. They start at 11:00 a.m. Eastern and continue until the scheduled auctions are completed.",
          "Location: front lobby of the courthouse in Port St. Joe.",
          "Address cited on the Clerk public records contact block: 1000 Cecil G. Costin, Sr. Blvd., Port St. Joe, FL 32456.",
          "The Clerk says sales are governed by Florida Statutes chapter 197.",
          "A standing weekday for every Gulf sale is not stated on this page.",
        ],
      },
      {
        h2: "Deposit",
        items: [
          "The Clerk will not maintain escrow accounts.",
          "Bring cash or certified funds for a five percent winning bid deposit.",
          "Bidders are not allowed to leave the courthouse to obtain these funds.",
        ],
      },
      {
        h2: "What the Clerk says you are buying",
        items: [
          "All properties sold at a tax deed sale qualify under buyer beware.",
          "Purchase of a tax deed does not warrant or guarantee clear and marketable title.",
          "The property information report the Clerk receives is only a brief record search for general information.",
        ],
      },
    ],
    links: [
      { href: "https://www.gulfclerk.com/courts/tax-deeds/", label: "Gulf County Clerk tax deeds page" },
      STATUTE,
    ],
    faqs: [
      {
        q: "Can I bid online in Gulf County?",
        a: "No. The Clerk page says auctions are in the front lobby of the courthouse in Port St. Joe. Bring cash or certified funds for a five percent deposit. You cannot leave the courthouse to get those funds.",
      },
      {
        q: "Does a Gulf County tax deed promise clear title?",
        a: "No. The Clerk says buyer beware, and that a tax deed does not warrant or guarantee clear and marketable title.",
      },
    ],
  },
  {
    slug: "hillsborough-county-fl",
    county: "Hillsborough",
    indexLine: "Online sales on Thursdays at 10:00 a.m. Full payment by 10:00 a.m. the next business day.",
    description:
      "Standing Hillsborough County, Florida tax deed sale rules from the Clerk: Thursday online sales, the deposit before bidding, and the next morning payment deadline.",
    lede:
      "Hillsborough County tax deed sales are online on Thursdays at 10:00 a.m. The deposit is due before you bid, and full payment is due by 10:00 a.m. the next business day.",
    sections: [
      {
        h2: "Where and when sales are held",
        items: [
          "Sales are online on Thursdays at 10:00 a.m. at hillsborough.realtaxdeed.com.",
          "The Clerk of the Circuit Court conducts the sale under Florida Statutes chapter 197.",
          "The Clerk does not advise on tax deed sales and lists folio numbers, not the condition of a structure.",
          "Research the property before bidding.",
        ],
      },
      {
        h2: "Deposit and payment",
        items: [
          "The deposit is 5% of the bid or $200, whichever is greater, before bidding. It is nonrefundable.",
          "Full payment, including documentary stamps and recording fees, is due by 10:00 a.m. the next business day.",
          "Payment can be online, or by cash or cashier's check to the Clerk.",
          "If full payment is not made, the Clerk cancels the bids, advertises the sale again, and applies the deposit to costs. Remaining funds may apply to the opening bid.",
        ],
      },
    ],
    links: [
      { href: "https://www.hillsclerk.com/taxdeeds", label: "Hillsborough Clerk tax deed sales page" },
      { href: "https://publicaccess.hillsclerk.com/TD/", label: "Hillsborough Clerk public access tax deed search" },
      { href: "https://www.hillsborough.realtaxdeed.com", label: "Hillsborough online tax deed auction site" },
      STATUTE,
    ],
    faqs: [
      {
        q: "What day are Hillsborough County tax deed sales?",
        a: "The Clerk FAQ says Thursdays at 10:00 a.m., online. Confirm the live list. This page does not add a date the Clerk has not posted.",
      },
      {
        q: "When is Hillsborough County final payment due?",
        a: "By 10:00 a.m. the next business day, including documentary stamps and recording fees.",
      },
    ],
  },
  {
    slug: "lee-county-fl",
    county: "Lee",
    indexLine: "Online sales on Tuesdays at 10:00 a.m. Balance due by 1:00 p.m. the next business day.",
    description:
      "Standing Lee County, Florida tax deed sale rules from the Clerk: Tuesday online sales, the deposit before bids are considered, and the 1:00 p.m. balance deadline.",
    lede:
      "Lee County tax deed sales are online on Tuesdays at 10:00 a.m. Register and fund the deposit before your bids count. The balance is due by 1:00 p.m. the next business day.",
    sections: [
      {
        h2: "Where and when sales are held",
        items: [
          "Sales are online on Tuesdays, starting at 10:00 a.m., at lee.realtaxdeed.com.",
          "The Clerk FAQ says sales follow Florida Statutes section 197.542.",
        ],
      },
      {
        h2: "Deposit and payment",
        items: [
          "Register on the auction site and place a valid deposit before bids are considered.",
          "The deposit is $200 or 5 percent of the maximum bid, whichever is greater, for each item you anticipate winning.",
          "Full payment is due by 1:00 p.m. the business day after the sale.",
          "Methods cited: wire, cash, cashier's check, or money order.",
          "Include recording fees and documentary stamps of $0.70 per $100 of the bid.",
          "If full payment is not made by that deadline, the deposit is forfeited and you may be barred from future tax deed sales.",
          "A tax deed does not guarantee clear title. Other liens and encumbrances may survive. Research before bidding.",
        ],
      },
    ],
    links: [
      { href: "https://www.leeclerk.org/departments/courts/property-sales/tax-deed-sales", label: "Lee Clerk tax deed sales page" },
      { href: "https://www.leeclerk.org/i-want-to/ask/frequently-asked-questions/tax-deed-sales", label: "Lee Clerk tax deed sales FAQ" },
      { href: "https://www.lee.realtaxdeed.com", label: "Lee online tax deed auction site" },
      STATUTE,
    ],
    faqs: [
      {
        q: "What day are Lee County tax deed sales?",
        a: "The Clerk page says Tuesdays, starting at 10:00 a.m., online. Confirm the live calendar before you treat a Tuesday as a sale date.",
      },
      {
        q: "When is the Lee County balance due?",
        a: "By 1:00 p.m. the business day after the sale, including recording fees and documentary stamps of $0.70 per $100 of the bid.",
      },
    ],
  },
  {
    slug: "collier-county-fl",
    county: "Collier",
    indexLine: "In person sales on Mondays as needed at 1:00 p.m. No phone or internet bids.",
    description:
      "Standing Collier County, Florida tax deed sale rules from the Clerk: in person Monday auctions, the deposit at the sale, and the 24 hour balance rule.",
    lede:
      "Collier County tax deed sales are in person. You must be at the auction or send a representative. The Clerk does not take phone bids or internet bids.",
    sections: [
      {
        h2: "Where and when sales are held",
        items: [
          "Auctions are in person on Mondays as needed at 1:00 p.m. The Clerk says that schedule is subject to change.",
          "Location: the first floor multi purpose room at the courthouse in the county government complex.",
          "Office cited: 3315 Tamiami Trail East, Ste. 102, Naples, FL 34112.",
          "You must be present or send a representative. Phone bids and electronic bids are not allowed.",
          "Arrive in person fifteen minutes before the sale. You cannot register or bid by mail or internet.",
          "The Clerk publishes each tax deed legal notice on its website for four consecutive weeks before the auction.",
          "The Clerk says the sales are governed by Florida Statutes chapter 197.",
        ],
      },
      {
        h2: "Deposit and payment",
        items: [
          "The successful bidder must provide a nonrefundable deposit of 5% of the bid or $200, whichever is greater, at the time of the sale.",
          "The balance is due in guaranteed funds, cash or a cashier's check, within 24 hours, excluding weekends and legal holidays, along with recording fees including documentary stamps.",
          "If full payment is not made, the Clerk cancels all bids and advertises the sale again.",
          "IRS Form 8300 is required for cash payments over $10,000, as the Clerk page describes that form.",
        ],
      },
      {
        h2: "What the Clerk says you are buying",
        items: [
          "Buyer beware. The tax deed does not guarantee clear and marketable title.",
          "Parcels are sold as is.",
          "The property information report is not a title search.",
        ],
      },
    ],
    links: [
      { href: "https://www.collierclerk.com/tax-deed-sales/", label: "Collier Clerk tax deed sales page" },
      { href: "https://www.collierclerk.com/tax-deed-sales/search-upcoming-sales-list/", label: "Collier Clerk current sales list" },
      { href: "https://collierclerk.com/wp-content/uploads/Tax-Deeds.pdf", label: "Collier Clerk tax deed FAQ" },
      STATUTE,
    ],
    faqs: [
      {
        q: "Can I bid online in Collier County?",
        a: "No. The Clerk page says you must be present or send a representative. Phone bids and internet bids are not allowed. Arrive fifteen minutes before the sale.",
      },
      {
        q: "What is the Collier County tax deed deposit?",
        a: "A nonrefundable deposit of 5% of the bid or $200, whichever is greater, at the time of the sale. The balance is due within 24 hours, excluding weekends and legal holidays.",
      },
    ],
  },
];
