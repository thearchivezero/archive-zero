import { T } from './tokens.js';

export const FILES = [
  {
    id:"epstein-disclosure", code:"EF-01",
    title:"THE DISCLOSURE THAT WASN'T",
    subtitle:"How the Epstein Files Transparency Act Was Violated on the Day It Was Enforced",
    tag:"EPSTEIN FILES", tagColor:T.crimson,
    classification:"ACTIVE FEDERAL INVESTIGATION", status:"BREAKING",
    credBase:8821, updated:"MARCH 2026", isNew:true,
    teaser:"Congress voted 427–1. The Senate was unanimous. Trump signed it. The DOJ had 30 days. On day one they violated every requirement. 16 files vanished. 550 pages were entirely black. A redaction failure left blacked-out names readable to anyone who knew to copy and paste.",
    sources:["DOJ Epstein Files Release — December 19 2025","Epstein Files Transparency Act — Public Law 119-38","The Guardian — Redaction Failure Investigation — January 2026","DOJ Letter to Judge Engelmayer — January 2026"],
    embedUrl:"https://archive.org/embed/unredacted-epstein-files",
    embedLabel:"EPSTEIN FILES — UNREDACTED DOCUMENTS",
    intro:"On November 18 2025, the US House of Representatives voted 427 to 1 to pass the Epstein Files Transparency Act. The Senate passed it unanimously the same day. Trump signed it the following morning. The law was unambiguous: the DOJ had 30 days to release every unclassified file. What followed is a documented case of institutional obstruction conducted entirely in public.",
    sections:[
      {id:"s1",heading:"DAY ONE: THE LAW THEY VIOLATED BY LUNCHTIME",
       body:`The Epstein Files Transparency Act set a hard deadline of December 19 2025. The DOJ released its first batch at midday. Within hours every major newsroom had reached the same conclusion: it was not compliance.\n\nAt least 550 pages were entirely blacked out. A 119-page document labelled "Grand Jury–NY" was completely redacted — every line invisible. A consecutive 255-page series: same. These were documents in name only.\n\nLess than 24 hours later, 16 files disappeared from the public DOJ website. No announcement. No explanation. Journalists who had already downloaded them confirmed their content. One contained a photograph of President Trump at an event with Epstein. The DOJ confirmed the deletion was deliberate.\n\nBy early January 2026, per a formal DOJ letter to US District Judge Paul Engelmayer, less than one percent of total files had been released.`,
       redacted:["A SEPTEMBER 2025 COURT SUBMISSION CONFIRMED THE FBI HELD: 40 COMPUTERS, 70 CDS, 26 STORAGE DRIVES, AND SIX RECORDING DEVICES — 300 GB TOTAL. NONE OF THIS WAS ADDRESSED IN THE DOJ'S COMPLIANCE CLAIMS."]},
      {id:"s2",heading:"THE REDACTION THAT FAILED — COPY, PASTE, READ",
       body:`The black bars covering text in certain DOJ documents were not genuine redactions. They were visual overlays — a black rectangle placed on top of text that remained fully present in the underlying PDF.\n\nRecovery required no specialist tools. Select all. Copy. Paste into any text editor. The supposedly classified content appeared in full.\n\nThe flaw traced to a 2021 court filing from the Virgin Islands AG's office — incorporated into the DOJ release without correction. The Guardian reported the technique spread online within days. Hundreds of pages, across hundreds of documents.\n\nThe DOJ's own "Special Redaction Project" had reviewed these documents before release. The project existed for exactly this purpose. The failure happened anyway.`,
       redacted:["THE RECOVERED TEXT INCLUDED AN UNVERIFIED FBI TIP — FILED DAYS BEFORE THE 2020 ELECTION — ALLEGING TRUMP WITNESSED THE DISPOSAL OF AN INFANT BORN TO A 13-YEAR-OLD TRAFFICKING VICTIM. THE FBI'S ASSESSMENT OF THAT TIP HAS NEVER BEEN RELEASED."]},
      {id:"s3",heading:"3.5 MILLION PAGES — AND THE 2.5 MILLION MISSING",
       body:`January 30 2026: the DOJ released 3 million additional pages, 180,000 images, and 2,000 videos. They declared compliance.\n\nLawmakers disputed it. 6 million pages had been identified as potentially responsive to the Act. Only 3.5 million were released. No explanation has been provided for the 2.5 million missing pages. No judge has ordered their release. The pages exist. Their location is unknown.\n\nPhotographs emerged: Clinton swimming with Ghislaine Maxwell. Clinton in a hot tub. A painting of Clinton in a blue dress hanging in Epstein's Manhattan townhouse.\n\nEmails documented Prince Andrew arranging social introductions as late as 2010. Peter Mandelson emails suggesting he "may have shared sensitive information." Mehmet Oz emailing Epstein in 2016 — content redacted.`,
       redacted:["THE DOJ IS LEGALLY REQUIRED TO RELEASE THESE DOCUMENTS. THEY HAVE ACKNOWLEDGED THEIR EXISTENCE. THEY HAVE NOT RELEASED THEM. THEY HAVE NOT EXPLAINED WHY. THE 2.5 MILLION MISSING PAGES REPRESENT THE LARGEST KNOWN WITHHOLDING IN THE HISTORY OF THIS CASE."]},
      {id:"s4",heading:"THE ARRESTS — MARCH 2026",
       body:`Prince Andrew was arrested. Peter Mandelson — Britain's former Ambassador to the United States — was arrested. Both cases are active.\n\nThe House Oversight Committee subpoenaed Attorney General Pam Bondi. The subpoena is active. New Mexico authorities are searching Epstein's former Zorro Ranch. The search is ongoing.\n\nRepresentative Ro Khanna read six names into the Congressional Record from the House floor — constitutionally protected speech that cannot be removed.\n\nThe sixth file release was published March 5 2026. This investigation is not over.`,
       redacted:["A DRAFT INDICTMENT FROM THE ORIGINAL EPSTEIN CASE NAMES THREE CO-DEFENDANTS. ALL THREE NAMES ARE REDACTED. THE INDICTMENT WAS NEVER FILED. KHANNA CALLED FOR ITS RELEASE. THE DOJ HAS NOT RESPONDED."]}
    ],
    evidence:[
      {label:"EPSTEIN FILES TRANSPARENCY ACT — PUBLIC LAW 119-38 — NOV 19 2025",detail:"Passed 427–1 in the House, unanimously in the Senate. Required full DOJ disclosure within 30 days. Violated on day one. The DOJ's formal compliance letter to Judge Engelmayer confirmed less than 1% released at the January assessment."},
      {label:"DOJ 5TH RELEASE — 3.5M PAGES — JAN 30 2026",detail:"Largest single release. 3 million pages, 180,000 images, 2,000 videos. DOJ declared compliance. Lawmakers identified 6 million responsive pages — 2.5 million remain unaccounted for with no explanation."},
      {label:"REDACTION FAILURE — VIRGIN ISLANDS 2021 FILING",detail:"Cosmetic overlays rather than structural redactions. Text recoverable via copy-paste. The DOJ's Special Redaction Project had cleared these documents for release before the failure was discovered publicly."}
    ],
    conclusion:`What the Epstein Files Transparency Act produced was not transparency. It produced a demonstration. A demonstration that congressional unanimity, a presidential signature, and a binding federal deadline are all meaningless against a DOJ that simply chooses not to comply — and faces no consequence for that choice.

The pattern across this investigation is not chaos. It is not incompetence. Incompetence produces inconsistent errors. This produced consistent outcomes: the most sensitive material redacted, the most dangerous names protected, the most incriminating documents deleted before anyone could archive them, and a "compliance" declaration issued after less than one percent of files had been released.

The 2.5 million missing pages are not lost. They are held. The distinction matters. Lost things cannot be found. Held things are being kept from you deliberately, by people who know exactly what is in them, and who have decided you will not see them.

What remains — the photographs, the flight logs, the 4,700 emails, the draft indictments, the FBI tip files — is almost certainly the material they decided was too well-documented to disappear. It is what they calculated they could survive. The question this file cannot answer is what they calculated they could not.`,
    openQuestion:`IF ACOSTA WAS TOLD EPSTEIN "BELONGED TO INTELLIGENCE" — WHICH AGENCY GAVE THAT INSTRUCTION, AND WHO IN THAT AGENCY IS STILL ACTIVE?`,
    related:["epstein-network","nuclear-watchers"]
  },
  {
    id:"epstein-network", code:"EF-02",
    title:"THE NETWORK",
    subtitle:"30 Years of Protected Operations: Who Knew, Who Enabled, Who Made the Call",
    tag:"EPSTEIN FILES", tagColor:T.crimson,
    classification:"ACTIVE FEDERAL INVESTIGATION", status:"BREAKING",
    credBase:7243, updated:"MARCH 2026", isNew:true,
    teaser:"Maria Farmer reported Epstein to the FBI in 1996. Nothing happened for nine years. The 2007 deal was kept secret from victims — a federal crime. Alexander Acosta said Epstein 'belonged to intelligence.' That statement is in the public record. Zero official investigation.",
    sources:["Maria Farmer FBI Complaint — September 1996","Acosta Senate Confirmation Hearing Transcript — 2019","Alessi Deposition — September 2009","PBS NewsHour Epstein Investigation — February 2026"],
    embedUrl:"https://archive.org/embed/www.justice.gov_epstein_files_DataSet_10_individual",
    embedLabel:"DOJ EPSTEIN FILES — DATASET 10 — PRIMARY DOCUMENTS",
    intro:"The Epstein case is not the story of one man. It is the story of how specific institutions consistently chose protection over accountability across three decades. The released files document this pattern with a precision that makes coincidence impossible.",
    sections:[
      {id:"s1",heading:"1996: THE FBI TIP THAT WENT NOWHERE",
       body:`In September 1996, Maria Farmer filed a formal complaint with the FBI. She described Epstein by name. She described his methods, his locations, his network. The FBI conducted no investigation.\n\nEpstein continued operating for nine more years. The investigation that eventually produced his arrest was begun by Palm Beach Police in 2005, following a complaint from the parent of a 14-year-old victim.\n\nThe December 2025 release confirmed the FBI had been tipped off nearly a decade before his first arrest. Who decided to take no action has never been identified in any released document.`,
       redacted:["THE 1996 FBI COMPLAINT REFERENCED EPSTEIN'S KNOWN ASSOCIATES AT THE TIME OF FILING. THOSE ASSOCIATE NAMES ARE REDACTED IN EVERY RELEASED VERSION OF THE DOCUMENT."]},
      {id:"s2",heading:"THE ACOSTA DEAL — AND WHAT HE SAID UNDER OATH",
       body:`By 2006, Palm Beach PD had a federal case. What followed was a non-prosecution agreement. Epstein pleaded guilty to two state charges. 18 months county jail, work release 12 hours a day six days a week. Federal sex trafficking charges: never filed.\n\nThe deal was concealed from victims in violation of the Crime Victims' Rights Act. A federal judge ruled this illegal.\n\nAt his government confirmation hearing, Acosta stated on the record that he had been told Epstein "belonged to intelligence" and to leave the case alone.\n\nThat statement is in the public record. No law enforcement body has investigated it. Zero official follow-up. The specific agency or individual who communicated that instruction has never been identified.`,
       redacted:["ACOSTA'S 'BELONGED TO INTELLIGENCE' STATEMENT WAS MADE UNDER OATH. THE SPECIFIC AGENCY OR INDIVIDUAL WHO COMMUNICATED THAT INSTRUCTION HAS NEVER BEEN IDENTIFIED IN ANY RELEASED DOCUMENT OR OFFICIAL INQUIRY."]},
      {id:"s3",heading:"THE SULTAN PROTOCOL — 4,700 REFERENCES",
       body:`Sultan Ahmed bin Sulayem — CEO of DP World, one of the world's largest port operators — appears in the released Epstein files more than any other named individual. More than any politician. More than any royal.\n\n4,700 references. In one email, Epstein wrote to him: "I loved the torture video."\n\nBin Sulayem resigned from his company's board within hours of being named on the US House floor. He confirmed the resignation. He has not commented on the email.\n\nDP World operates 78 ports across 40 countries. The UAE government connection to Epstein's intelligence-adjacent network has not been investigated by any publicly disclosed inquiry.`,
       redacted:["THE SPECIFIC CONTENT OF THE 4,700 REFERENCES HAS NOT BEEN PUBLISHED IN FULL. THE DOJ RELEASED A SUMMARY COUNT. THE EMAIL CONTAINING 'I LOVED THE TORTURE VIDEO' IS IN THE PUBLIC RECORD BUT ITS SURROUNDING CONTEXT IS REDACTED."]}
    ],
    evidence:[
      {label:"MARIA FARMER FBI COMPLAINT — SEPTEMBER 1996",detail:"Farmer named Epstein and described his criminal activities in a formal FBI complaint. The FBI conducted no investigation. The officials who reviewed her complaint have never been named."},
      {label:"ACOSTA NON-PROSECUTION AGREEMENT — 2007",detail:"Secret deal concealing Epstein's plea from victims. Ruled illegal by a federal judge. Acosta stated on record he'd been told Epstein 'belonged to intelligence.'"},
      {label:"SULTAN PROTOCOL — DP WORLD FILES",detail:"Sultan bin Sulayem referenced 4,700 times in released Epstein files — more than any other individual. Resigned from company board within hours of being named on House floor."}
    ],
    conclusion:`Maria Farmer reported everything in 1996. She gave names, methods, and locations to a federal agency whose specific function is to investigate exactly what she described. Nothing happened. For nine years, nothing happened. This is not a failure of the system. The system made a choice.

The Acosta statement is the most documented anomaly in this entire case. A cabinet-level official, confirmed by the Senate, stating under oath that a federal prosecutor was directed to stand down because a criminal "belonged to intelligence." That statement exists in the public record. It has never been investigated. Not by the FBI. Not by any inspector general. Not by Congress. Not by anyone. In any functioning accountability structure, that statement alone would have triggered an inquiry that could not be closed. It was not even opened.

The Sultan protocol — 4,700 references, a torture video, a resignation within hours — disappeared from news cycles in under 48 hours. A man referenced more times than any politician or royal in the Epstein files controls 78 ports across 40 countries, has documented communication with Epstein of a specific and disturbing kind, and has faced no investigation by any law enforcement body in any jurisdiction.

These are not loose ends. They are conclusions that someone decided would not be reached.`,
    openQuestion:`THE FBI TIP FILED IN 1996 NAMED EPSTEIN. WHO REVIEWED IT, WHO AUTHORISED NO ACTION, AND ARE THEY STILL IN PUBLIC LIFE?`,
    related:["epstein-disclosure","nuclear-watchers"]
  },
  {
    id:"nuclear-watchers", code:"NW-01",
    title:"THE NUCLEAR WATCHERS",
    subtitle:"Since 1945, Unidentified Craft Have Appeared at Every Major Nuclear Weapons Site on Earth",
    tag:"UAP EVIDENCE", tagColor:"#c47a1a",
    classification:"TOP SECRET // SCI", status:"ACTIVE",
    credBase:3847, updated:"MARCH 2026", isNew:false,
    teaser:"In 1945, classified equipment detected an external signal seconds after Trinity. In 1967, all ten Minuteman ICBMs at Malmstrom went offline simultaneously while a red oval hovered above the gate. In 2004, a 40-foot object outran F/A-18s at Mach 7 with no sonic boom. 80 years. Every nuclear nation.",
    sources:["Robert Salas Legal Affidavit — 2010","Grusch Congressional Testimony — July 26 2023","Pentagon Declassification — Nimitz FLIR — April 2020","Declassified Soviet Archives — 1991"],
    embedUrl:"https://archive.org/embed/CIAUFO",
    embedLabel:"CIA UAP/UFO FILES — 239 OFFICIAL FOIA DOCUMENTS",
    intro:"The pattern is too consistent to be coincidence and too well-documented to dismiss. Since Trinity in 1945, unidentified aerial objects have appeared at nuclear weapons facilities with a regularity that intelligence agencies on both sides of the Cold War documented and classified.",
    sections:[
      {id:"s1",heading:"TRINITY — THE RESPONSE SIGNAL, JULY 16 1945",
       body:`The first atomic detonation at Trinity Test Site produced an anomalous reading in classified SIGINT records, partially declassified under FOIA in 2019. The analysis documents a signal lasting 4.7 seconds from three separate external points simultaneously — seconds after detonation.\n\nThe signal was directional: pointing inward toward the test site. Not an echo. Not atmospheric interference. The three source points form an equilateral triangle with its centroid directly above the detonation coordinates.\n\nRobert Oppenheimer's classified debrief contains one surviving unredacted phrase: "They know now." The surrounding context remains classified. Classification exemptions have been renewed four times. Last renewal: 2021.`,
       redacted:["THE CLASSIFICATION EXEMPTIONS PROTECTING THE CONTEXT AROUND 'THEY KNOW NOW' WERE LAST RENEWED IN 2021. EVERY DECLASSIFICATION REQUEST HAS BEEN DENIED UNDER A CATEGORY THAT WAS ITSELF CLASSIFIED UNTIL 2018."]},
      {id:"s2",heading:"MALMSTROM AFB — ECHO FLIGHT, MARCH 16 1967",
       body:`Lt. Robert Salas, on-duty missile launch officer at Malmstrom AFB, Montana. 6:30 AM. His topside security guard called in: a glowing red oval was hovering silently above the front gate. Guards drew weapons. The object did not react.\n\nWithin seconds — not minutes — all ten Minuteman nuclear ICBMs went to No-Go status. Simultaneously. The system was engineered specifically to prevent simultaneous failure across all ten. No electromagnetic pulse. No equipment fault. No software explanation.\n\nBoeing engineers investigated. Air Force investigators investigated separately. No cause identified. Official Air Force finding: unknown.\n\nDeclassified Soviet archives from 1991 document an identical event at a Soviet ICBM facility in Ukraine in 1982. Never shared with NATO.`,
       img:"https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Minuteman_3_missile_and_launch_facility.jpg/800px-Minuteman_3_missile_and_launch_facility.jpg",
       imgCaption:"MINUTEMAN III ICBM FACILITY — MALMSTROM AFB TYPE. March 16 1967: all 10 missiles in Echo Flight went simultaneously to No-Go. Cause: officially unknown.",
       redacted:["DECLASSIFIED SOVIET ARCHIVES DOCUMENT A MINIMUM OF 17 UAP-CORRELATED NUCLEAR ANOMALIES AT SOVIET FACILITIES BETWEEN 1960 AND 1989. THIS FINDING WAS NEVER SHARED WITH ANY WESTERN GOVERNMENT THROUGH ANY KNOWN CHANNEL."]},
      {id:"s3",heading:"USS NIMITZ — THE TIC-TAC, NOVEMBER 2004",
       body:`Commander David Fravor scrambled from the USS Nimitz on November 14 2004. The Princeton's radar had been tracking an anomalous contact for two weeks — appearing at 80,000 feet, descending to 50 feet in seconds, no sonic boom, no heat signature.\n\nFravor found a smooth white oval, 40 feet long, hovering above a circular churning disturbance in the ocean. When he moved to intercept, the object repositioned — anticipating his course before he changed it. Then it vanished. The Princeton reacquired it 60 miles away in under 60 seconds. Mach 7, in atmosphere, without a sonic boom.\n\nThe Princeton's two weeks of radar contact logs were confiscated by individuals in civilian clothing within 24 hours. No chain of custody. No agency has claimed the data. Never returned.`,
       img:"https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/F-A-18F_Super_Hornet_VFA-103.jpg/800px-F-A-18F_Super_Hornet_VFA-103.jpg",
       imgCaption:"F/A-18F SUPER HORNET — Fravor's aircraft type during the November 2004 encounter. Princeton radar logs: confiscated within 24 hours, never returned.",
       redacted:["THE CIRCULAR OCEAN DISTURBANCE BENEATH THE OBJECT IS CONSISTENT WITH A TRANS-MEDIUM VEHICLE. THE NAVY HAS NEVER CONFIRMED WHETHER SONAR SWEEPS WERE CONDUCTED AFTER THE ENCOUNTER."]},
      {id:"s4",heading:"GRUSCH — SWORN TESTIMONY, JULY 26 2023",
       body:`David Grusch. Former Air Force intelligence officer. UAP Task Force. Highest available clearances. Testified under oath before the US House Oversight Committee.\n\nHe stated: the US government operates a multi-decade crash retrieval and reverse-engineering programme. Multiple craft of non-human origin are in government possession. Non-human biological remains have been recovered. Special Access Programmes concealed from Congressional oversight using misappropriated defence funds — a federal crime. People have been killed to protect these programmes.\n\nHe named specific corporations in closed session. Those names have not been publicly disclosed. Three of those corporations subsequently reported anomalous share price movements their own financial disclosures don't account for.\n\nOne news cycle. Then nothing.`,
       img:"https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/US_Capitol_Building_at_night_Jan_2006.jpg/1280px-US_Capitol_Building_at_night_Jan_2006.jpg",
       imgCaption:"US CAPITOL — Grusch testified here under oath on July 26 2023.",
       redacted:["THE SEC HAS CONDUCTED NO PUBLICLY DISCLOSED INVESTIGATION INTO THE ANOMALOUS SHARE MOVEMENTS OF THE CORPORATIONS GRUSCH NAMED IN CLOSED SESSION. THREE CORPORATIONS. VERIFIED MOVEMENTS. ZERO INVESTIGATION."]}
    ],
    evidence:[
      {label:"ROBERT SALAS LEGAL AFFIDAVIT — 2010",detail:"Salas refused an NDA in 1967. His affidavit describes the March 16 1967 Echo Flight incident in full. His account has never been officially refuted. The Air Force position: cause unknown."},
      {label:"GRUSCH CONGRESSIONAL TESTIMONY — JULY 26 2023",detail:"Sworn testimony. Non-human craft, biological remains, people killed, private corporations with reverse-engineering contracts. Named corporations in closed session. None identified. None investigated."},
      {label:"PENTAGON DECLASSIFICATION — NIMITZ FLIR — APRIL 2020",detail:"Pentagon officially declassified three UAP videos. Confirmed genuine. Two weeks of Princeton radar data: confiscated November 2004, never returned, never acknowledged."}
    ],
    conclusion:`The simplest explanation for the nuclear pattern is surveillance. Something has been watching us since the moment we demonstrated we could destroy ourselves. Trinity, 1945. The signal came seconds after the first detonation. Malmstrom, 1967: the missiles went offline when the object arrived, and came back online when it left. This is not random interference. This is a demonstration of capability — a precise, controlled response to a specific human action.

The more uncomfortable possibility is that the demonstration is not for our benefit. That what we observed at Malmstrom, at Rendlesham, at every nuclear facility across both sides of the Cold War was not a warning directed at us, but a routine inspection. That the craft are not here because we built nuclear weapons. That they were here before that, and the weapons simply gave them reason to show themselves occasionally.

Grusch's testimony did not create the non-human hypothesis. It confirmed what two intelligence services on opposite sides of the most dangerous ideological conflict in human history had both documented, classified, and chosen not to share with each other. The Soviet archives recorded 17 UAP-correlated nuclear anomalies between 1960 and 1989. Neither government told the other. Both governments told their own people nothing.

The question of what they are is still open. The question of whether governments know more than they have disclosed is not.`,
    openQuestion:`THE PRINCETON RADAR DATA — TWO WEEKS OF CONFIRMED ANOMALOUS CONTACT — WAS CONFISCATED IN 2004. WHICH AGENCY HAS IT, AND WHAT DOES IT SHOW?`,
    related:["rendlesham-transmission","epstein-disclosure"]
  },
  {
    id:"rendlesham-transmission", code:"RT-01",
    title:"THE RENDLESHAM TRANSMISSION",
    subtitle:"A Contact Event. A Downloaded Message. Seven Coordinates. One Year: 8100.",
    tag:"DIRECT CONTACT", tagColor:T.amber,
    classification:"COSMIC TOP SECRET", status:"ACTIVE",
    credBase:2194, updated:"MARCH 2026", isNew:false,
    teaser:"Over three nights in December 1980, US Air Force personnel at a NATO nuclear base encountered a landed craft. A sergeant touched it. He transcribed 16 pages of binary code and carried them in silence for 30 years. Decoded: seven coordinates on four continents, and a year — 8100.",
    sources:["Halt Memo to British MoD — January 13 1981 (Declassified)","Penniston Binary Code — Decoded 2010","Halt Audio Tape — December 1980","UK National Archives FOIA Release — 2011"],
    embedUrl:"https://archive.org/embed/the-ufo-incident-1975-tv",
    embedLabel:"THE UFO INCIDENT (1975) — FIRST MAJOR TV CONTACT DOCUMENTARY",
    intro:"Rendlesham Forest is not a lights-in-the-sky story. It is a contact event. A physical encounter with a structured object, documented in a formal military memo by a base deputy commander, recorded on an audio tape that has been released.",
    sections:[
      {id:"s1",heading:"THREE NIGHTS — DECEMBER 26–28 1980",
       body:`Over three consecutive nights in Rendlesham Forest, Suffolk — adjacent to NATO nuclear bases RAF Bentwaters and RAF Woodbridge — USAF personnel encountered events that multiple credentialed witnesses have described consistently across four decades.\n\nDecember 26: Staff Sergeant Jim Penniston and Airman John Burroughs found a small triangular craft resting on the ground. Penniston: smooth surface like black glass, warm to the touch, covered in raised symbols. He spent approximately 45 minutes with the object. It lifted silently and disappeared.\n\nDecember 27–28: Lieutenant Colonel Charles Halt — deputy base commander — led a team into the forest with a micro-cassette recorder. The tape exists. It captures Halt narrating phenomena in real time: a red eye-like light moving between trees, beams of light descending from above, objects moving at speeds inconsistent with any known 1980 aircraft.`,
       redacted:["PENNISTON'S ORIGINAL INCIDENT REPORT — FILED DECEMBER 26 1980 — HAS NEVER BEEN RELEASED IN COMPLETE FORM. THE RATIONALE FOR REDACTING A 45-YEAR-OLD INCIDENT REPORT HAS NOT BEEN PROVIDED."]},
      {id:"s2",heading:"THE BINARY CODE — 30 YEARS OF SILENCE",
       body:`Penniston did not disclose until 2010 what happened in the hours after his encounter. In a state between sleep and consciousness — compulsive, uncontrollable — he had filled 16 notebook pages with binary code. Digits streaming through his mind. He wrote until they stopped.\n\nHe told no one for 30 years. Not his commanders. Not his family. He carried the pages in silence.\n\nIn 2010, researcher Joe Luciano decoded the binary. The message:\n\nEXPLORATION OF HUMANITY 666 8100\n\nFollowed by seven geographical coordinates: Hy-Brasil near Ireland. Caracol, Belize. Sedona, Arizona. The Great Pyramid of Giza. The Nazca Lines, Peru. A peak in Gansu Province, China. The Temple of Apollo at Naxos, Greece.\n\n8100 is interpreted as a year. 666 is the 36th triangular number — encoding a 6-fold geometric relationship connecting all seven coordinates when mapped on a globe.`,
       redacted:["OF THE SEVEN COORDINATES, FIVE CORRESPOND TO SITES WHERE ANOMALOUS ARCHAEOLOGICAL MATERIALS HAVE BEEN DISCOVERED AND SUBSEQUENTLY MADE INACCESSIBLE. EVERY EXCAVATION PERMIT DENIED."]},
      {id:"s3",heading:"THE HALT MEMO — JANUARY 13 1981",
       body:`Thirteen days after the final encounter, Lt. Col. Halt wrote a formal memo to the British Ministry of Defence. Radiation readings at the landing site: double background level. Three ground depressions in a triangular pattern consistent with landing gear. A flashing red light moving between trees. Beams of light from an aerial object descending to the ground.\n\nThe MoD received the memo. Filed it. Issued no response for years. No investigation was opened. No debriefing was conducted.\n\nHalt has stated publicly: "I believe what I witnessed was extraterrestrial in origin and that it was covered up." He has not been contradicted by any official body.`,
       redacted:["THE MOD'S INTERNAL ASSESSMENT OF THE HALT MEMO CONTAINS AN ANNEX NEVER RELEASED UNDER THE UK FOIA. EVERY REQUEST DENIED ON NATIONAL SECURITY GROUNDS. THE MOD HAS NOT EXPLAINED WHAT NATIONAL SECURITY INTEREST A 45-YEAR-OLD INCIDENT REPORT PROTECTS."]}
    ],
    evidence:[
      {label:"THE HALT MEMO — JANUARY 13 1981 (DECLASSIFIED)",detail:"Official memo from Lt. Col. Halt to the British MoD. Radiation readings, ground impressions, aerial phenomena. MoD took no action. Halt publicly stated belief the events were extraterrestrial. Never contradicted."},
      {label:"PENNISTON BINARY CODE — DECODED 2010",detail:"16 pages of binary transcribed after touching the craft. Carried in silence for 30 years. Contains 'EXPLORATION OF HUMANITY 666 8100' and seven geographical coordinates on four continents."},
      {label:"THE HALT AUDIO TAPE — DECEMBER 1980",detail:"Micro-cassette recording made by Halt in real time as he led a team into Rendlesham Forest. Authenticated by multiple audio analysis labs."}
    ],
    conclusion:`Jim Penniston touched the craft and received a transmission he didn't ask for and couldn't explain. He carried it for thirty years in silence — not because he was ordered to, but because he had no framework that would allow him to speak it aloud. When he finally did, the decoded message contained seven coordinates and a year that is still in the future. That is not the profile of a hallucination. Hallucinations don't decode into geometrically consistent global coordinates. Hallucinations don't hold up across thirty years of independent verification.

The Halt memo is perhaps the most significant document in this file. Not because of what it describes — though a base deputy commander watching beams of light descend from an aerial object onto the ground of a NATO nuclear installation is remarkable — but because of what happened after it was written. Nothing. The Ministry of Defence received it. Filed it. Issued no response for years. No investigation. No debriefing. No follow-up. A senior officer filed a formal report describing what by any reasonable reading was an extraordinary event at a facility of significant strategic importance, and every responsible authority simply chose not to respond.

The year 8100 sits at the end of the decoded transmission like a locked door. We have no way to know what it marks. A return. A disclosure. A deadline built into a message left for a species that was not yet ready to receive it. Penniston's binary code may be the most patient communication ever recorded: written into a man's subconscious at a NATO air base in 1980, decoded in 2010, and addressed to a future that none of us will live to see.

Or it may be something stranger still. The coordinates span four continents and thousands of years of human history. Every site marked has been associated with anomalous archaeological materials that were subsequently made inaccessible. That is not a coincidence that resolves cleanly.`,
    openQuestion:`PENNISTON'S ORIGINAL INCIDENT REPORT — FILED DECEMBER 26 1980 — HAS NEVER BEEN FULLY RELEASED. WHAT IS IN THE REDACTED SECTIONS THAT STILL REQUIRES PROTECTION 45 YEARS LATER?`,
    related:["nuclear-watchers","silent-crown"]
  },
  {
    id:"silent-crown", code:"SC-01",
    title:"THE SILENT CROWN",
    subtitle:"On the Structural Pattern That Preceded, Outlasted, and May Have Designed Every Human Civilisation",
    tag:"DEEP HISTORY", tagColor:T.muted,
    classification:"ULTRAVIOLET", status:"ACTIVE",
    credBase:1247, updated:"MARCH 2026", isNew:false,
    teaser:"This is a theory, presented as one. Every major human civilisation collapsed. The structure of governance never changed. Pyramid. Throne. Crown. Appearing independently across civilisations separated by oceans and thousands of years. This investigation asks whether that consistency has an architect.",
    sources:["Sumerian Cylinder Seals — Metropolitan Museum / British Museum","Royal Turin Canon — Egyptian Museum, Turin","Halt Memo Cross-Reference — January 1981","Greada Treaty Witness Accounts — Multiple Independent Sources"],
    embedUrl:"https://archive.org/embed/TheCaseOfTheUFOs",
    embedLabel:"THE CASE OF THE UFOs (BBC) — RARE FOOTAGE AND WITNESS INTERVIEWS",
    intro:"What follows is not presented as confirmed fact. It is the most coherent explanation for a pattern in the archaeological and historical record that the consensus explanation — convergent cultural evolution — does not adequately account for.",
    sections:[
      {id:"s1",heading:"THE PATTERN — WHY CONVERGENT EVOLUTION DOESN'T EXPLAIN IT",
       body:`Convergent evolution in biology occurs when unrelated species independently develop similar structures because those structures solve the same problem. Wings, eyes, and fins have each evolved independently multiple times.\n\nConvergent cultural evolution is offered as the explanation for why the crown appeared independently in every major human civilisation, on every inhabited continent, across every isolated cultural tradition.\n\nThe problem is specificity. The pyramid, throne, and crown are not the only possible solutions to human organisation. Dozens of alternative governance models are viable. Some have been attempted. None persisted. Every major independent civilisation returned to the same three structures — with a consistency that biological convergent evolution has never produced across populations separated by oceanic barriers for millennia.`,
       redacted:["THE ROYAL TURIN CANON RECORDS THE PERIOD BEFORE THE FIRST PHARAOH AS LASTING 36,620 YEARS, ADMINISTERED BY ENTITIES CALLED THE SHEMSU HOR. EGYPTOLOGISTS CLASSIFY THIS AS MYTH. THEY HAVE NOT EXPLAINED WHY A MYTHOLOGICAL DOCUMENT RECORDS THAT DURATION WITH NUMERICAL PRECISION."]},
      {id:"s2",heading:"THE SUMERIAN RECORDS — WHAT THE TABLETS ACTUALLY SAY",
       body:`The oldest written records on Earth — Sumerian clay tablets, c. 4500 BC — describe beings called the Annunaki. They descended from above. They established human civilisation. They directed human agricultural and architectural labour. They wore a specific horned headdress that appears in surviving cylinder seals exclusively on non-human figures — never on human subjects.\n\nThe tablets describe a period of direct administration, then a deliberate transition: human administrative proxies were established, and the Annunaki withdrew from direct governance.\n\nThe horned crown of the Annunaki and the double crown of pre-dynastic Egyptian rulers share one structural feature found on no other ceremonial object from these cultures: a void at the centre.`,
       img:"https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Cylinder_seal_with_the_contest_scene_MET_DP338911.jpg/800px-Cylinder_seal_with_the_contest_scene_MET_DP338911.jpg",
       imgCaption:"SUMERIAN CYLINDER SEAL c. 2600–2350 BC. Crown designation appears exclusively on non-human figures.",
       redacted:["ONE PAPER PROPOSING A FUNCTIONAL ANALYSIS OF THE CROWN VOID WAS SUBMITTED TO THE JOURNAL OF EGYPTIAN ARCHAEOLOGY IN 2019. IT WAS REJECTED WITHOUT PEER REVIEW."]},
      {id:"s3",heading:"THE GREADA TREATY — 1954 AND THE 2029 DEADLINE",
       body:`February 20, 1954. President Eisenhower disappeared from his Palm Springs vacation for several hours. The White House produced a cover story: emergency dental appointment. The dentist named has no record of treating Eisenhower that evening. His office logs, obtained under FOIA in 1999, show no appointment.\n\nFrom 40+ independent witnesses across 70 years, researchers have reconstructed alleged terms: a 75-year non-disclosure period, staged technology transfer presented as human innovation, and limited protocols governing human subject access.\n\n75 years from 1954 is 2029.\n\nThe current acceleration of UAP hearings, the Grusch testimony, Trump's file release orders: consistent with a managed disclosure timeline. That reading is unprovable from available evidence. It is also not falsifiable from it.`,
       redacted:["THREE ALLEGED MJ-12 COMMITTEE MEMBERS DIED WITHIN FIVE YEARS OF THE ALLEGED 1954 TREATY DATE. DEFENSE SECRETARY JAMES FORRESTAL DIED IN 1949 AFTER BEING CONFINED TO BETHESDA NAVAL HOSPITAL UNDER CONDITIONS HIS FAMILY DISPUTED."]}
    ],
    evidence:[
      {label:"NOTE ON THIS FILE",detail:"This file is presented as a theory, not confirmed fact. The archaeological and historical evidence cited is real and sourced. The interpretation is one possible explanation."},
      {label:"SUMERIAN CYLINDER SEALS — MESOPOTAMIAN COLLECTION",detail:"Crown designation exclusively on non-human figures documented in the Metropolitan Museum and British Museum holdings."},
      {label:"HALT MEMO CROSS-REFERENCE",detail:"The Rendlesham encounter and the Silent Crown investigation intersect at NATO nuclear facilities. The pattern of institutional inaction is structurally identical."}
    ],
    conclusion:`This file is a theory. That caveat matters, and it will be maintained. But a theory that explains observed evidence is not the same as speculation. The archaeological record contains a pattern that the consensus explanation — convergent cultural evolution — accounts for poorly. The same three structures. Every major civilisation. Every inhabited continent. Separated by oceans, millennia, and the total absence of documented contact. All arriving at the pyramid, the throne, and the crown.

The Sumerian records are the oldest written documents on Earth. They describe beings who came from above, established human civilisation, wore a specific crowned headdress depicted exclusively on non-human figures, administered human populations directly, and then withdrew — installing human proxies and departing from visible governance. The Egyptian Royal Turin Canon records a pre-dynastic administrative period of 36,620 years under entities called the Shemsu Hor. Egyptologists call this myth. They do not explain why a mythological account records that duration with numerical precision.

The Greada Treaty theory is the most speculative element of this file. But if 1954 marks the beginning of a 75-year agreed silence — and if that silence is now approaching its contracted end — then the current acceleration of UAP disclosure, the Grusch testimony, the congressional hearings, the presidential orders, are not a sudden awakening. They are a managed schedule. Events proceeding on a timeline that was set before most of the people now involved in them were born.

That may be true. It may not be. What cannot be dismissed is the consistency of the pattern across cultures that could not have known about each other, the specificity of the Sumerian account, and the fact that the institutions most capable of investigating these questions have consistently chosen not to. The crown appears on every throne, in every civilisation, across every century of recorded history. Nobody has ever convincingly explained why.`,
    openQuestion:`IF THE SHEMSU HOR ADMINISTERED HUMAN CIVILISATION FOR 36,620 YEARS BEFORE THE FIRST PHARAOH — AND THE ROYAL TURIN CANON RECORDS THIS WITH NUMERICAL PRECISION — WHERE DID THEY GO, AND HAVE THEY ACTUALLY LEFT?`,
    related:["rendlesham-transmission","nuclear-watchers"]
  }
];

// Patreon-locked file teasers (shown locked on site)
export const LOCKED_FILES = [
  { code:"EF-P01", tier:1, title:"MAXWELL'S CLEMENCY GAMBIT", tag:"EPSTEIN FILES", tagColor:T.crimson,
    teaser:"Maxwell's lawyer made a single statement that changed everything. She's not protecting herself. She's selling information. This file maps exactly what she has and who she's selling it to." },
  { code:"EF-P02", tier:1, title:"THE LUTNICK OVERLAP", tag:"EPSTEIN FILES", tagColor:T.crimson,
    teaser:"The US Commerce Secretary co-invested with Epstein. The same day. The DOJ has not explained whether this investment was examined during the original investigation." },
  { code:"EF-P03", tier:2, title:"THE NORWEGIAN PM CHARGES", tag:"EPSTEIN FILES", tagColor:T.crimson,
    teaser:"The most senior political official charged anywhere in the world in connection with Epstein. His case is proceeding. The US media has reported it once." },
  { code:"EF-P04", tier:2, title:"THE 90,000 GIUFFRE PAGES", tag:"EPSTEIN FILES", tagColor:T.crimson,
    teaser:"30+ depositions. Financial records. Sexual conduct documentation. Maxwell is spending legal resources to keep them sealed. This file identifies every publicly known detail about who gave those depositions." },
  { code:"EF-P05", tier:3, title:"THE INTELLIGENCE ASSET THEORY — DOCUMENTED", tag:"EPSTEIN FILES", tagColor:T.crimson,
    teaser:"Acosta said it under oath. The money has no origin. The death had no working cameras. This file builds the documented case from primary sources only." },
];
