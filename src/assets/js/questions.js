// Domain order and weights follow https://www.isa.org/certification/cap/body-of-knowledge.
// The practice scenarios and self-checks are original. Domain numbers start at 1.
const domains = [
  {
    name: "Feasibility Study",
    chapter: 37,
    weight: 12,
    method:
      "Separate one-time project costs from annual savings and recurring expenses. State " +
      "which assumption would change the investment decision.",
    drill:
      "A retrofit costs $72,000 and saves $2,500 per month. Support costs $6,000 per year. " +
      "What is the simple payback? What if savings fall 20%?",
    solution:
      "Annual net benefit is $30,000 − $6,000 = $24,000, so payback is 3 years. At 80% " +
      "savings, the benefit falls to $18,000 and payback rises to 4 years.",
  },
  {
    name: "Definition",
    chapter: 38,
    weight: 14,
    method:
      "Turn a vague customer request into an acceptance test. Name the trigger, expected " +
      "result, limit and operating conditions.",
    drill:
      "Rewrite “the shift report must be fast” as a measurable requirement. Explain how you " +
      "would test it.",
    solution:
      "For example, with 10 concurrent users and a full shift of data, the report must " +
      "render within 5 seconds of the request in each of 10 trials. Time the full " +
      "request-to-display interval. Agree on limits with the customer.",
  },
  {
    name: "System Design",
    chapter: 5,
    weight: 23,
    method:
      "Sketch the signal path, label both endpoints and check the units at each step. " +
      "Include a midpoint or a boundary case in your test.",
    drill:
      "A linear 4–20 mA temperature transmitter covers −40 to 160 °C. What should 8 mA " +
      "display? What current represents 110 °C?",
    solution:
      "8 mA is 25% of span. −40 + 0.25 × 200 = 10 °C. For 110 °C, the fraction is 150 ÷ 200 " +
      "= 0.75, so the signal is 4 + 0.75 × 16 = 16 mA.",
  },
  {
    name: "Development",
    chapter: 13,
    weight: 16,
    method:
      "Trace one scan at a time. Record the last input, current input, stored state and " +
      "resulting action, including an exception case.",
    drill:
      "A rising-edge counter starts at zero with previous input false. Inputs are 0, 1, 1, " +
      "0, 1, 0, 1, 1. List the count after each scan.",
    solution:
      "The counts are 0, 1, 1, 1, 2, 2, 3, 3. Only scans 2, 5 and 7 contain a false-to-true " +
      "transition. A level-based increment would count five true scans.",
  },
  {
    name: "Deployment",
    chapter: 11,
    weight: 15,
    method:
      "Identify which part of the installed path each test proves. Write what to record when " +
      "observed and expected behavior differ.",
    drill:
      "A factory simulation passed. At site, two instruments show the same value and a swap " +
      "is suspected. What evidence would settle the issue?",
    solution:
      "Under the approved site test plan, distinguish one input at a time. Record the " +
      "physical identifier, expected controller and display tags, actual responses and " +
      "timing. Record and retest any discrepancy.",
  },
  {
    name: "Operation and Maintenance",
    chapter: 23,
    weight: 20,
    method:
      "Distinguish observed performance from assumptions. Use a time line to avoid counting " +
      "overlapping downtime twice.",
    drill:
      "In 200 scheduled hours, two outages last 5 and 4 hours. They overlap for 2 hours. How " +
      "much time was lost and what was availability?",
    solution:
      "Count the overlap once. Lost time is 5 + 4 − 2 = 7 hours, leaving 193 hours of " +
      "uptime. Availability is 193 ÷ 200 = 96.5%.",
  },
];

// Question positions are saved in the browser. Change the storage version if reordered.
const questions = [
  {
    domain: 3,
    topic: "Linear signals",
    chapter: 5,
    prompt:
      "A pressure transmitter maps 0–250 psi linearly to 4–20 mA. The controller reads 13.6 " +
      "mA. What pressure should the operator see?",
    options: [
      "120 psi",
      "100 psi",
      "150 psi",
      "170 psi",
    ],
    answer: "C",
    why:
      "Subtract the live zero first. The fraction of span is (13.6 − 4) ÷ (20 − 4) = 0.60. " +
      "Multiply by 250 psi to get 150 psi. Dividing by 20 instead treats 0 mA as the bottom " +
      "of the range.",
  },
  {
    domain: 1,
    topic: "Simple payback",
    chapter: 37,
    prompt:
      "A retrofit costs $120,000 installed. It saves $36,000 in scrap and $12,000 in energy " +
      "each year, with $8,000 in new annual service fees. Ignoring discounting, what is the " +
      "simple payback?",
    options: [
      "2.5 years",
      "3.0 years",
      "3.3 years",
      "4.3 years",
    ],
    answer: "B",
    why:
      "Annual net savings are $36,000 + $12,000 − $8,000 = $40,000. Divide the installed " +
      "cost by that annual benefit. The tempting 2.5 years ignores the new service cost.",
  },
  {
    domain: 2,
    topic: "Acceptance criteria",
    chapter: 38,
    prompt:
      "Operators say a new display must show a pump trip quickly. Which requirement makes " +
      "that expectation directly testable from the controller to the screen?",
    options: [
      "Poll the controller every 500 ms.",
      "Use the same graphics as the newest line.",
      "Give pump trips the highest display priority.",
      "Show the trip within 2 s of the controller trip bit changing under peak load.",
    ],
    answer: "D",
    why:
      "The last choice defines a trigger, a visible response, a time limit and a load " +
      "condition. A fast poll alone leaves network, processing and screen delays untested.",
  },
  {
    domain: 4,
    topic: "PLC scan logic",
    chapter: 13,
    prompt:
      "A PLC runs a task every 10 ms. A part sensor stays true for eight scans, then goes " +
      "false before the next part. Which implementation adds exactly one count per part?",
    options: [
      "Increment on the false-to-true transition.",
      "Increment on each scan with a true input.",
      "Increment on both transitions of the input.",
      "Increment every second scan with a true input.",
    ],
    answer: "A",
    why:
      "Store the previous input and count only when the current input is true and the " +
      "previous one was false. The four methods would count 1, 8, 2 and 4 respectively for " +
      "this pulse.",
  },
  {
    domain: 5,
    topic: "Site acceptance",
    chapter: 11,
    prompt:
      "A factory test used simulated inputs. At the plant, two identical level transmitters " +
      "may be cross-wired. Which planned acceptance test directly checks the installed tag " +
      "mapping?",
    options: [
      "Replay the factory simulation for each controller tag.",
      "Use the same simulated value on both operator displays.",
      "Apply a distinct test input at each field device in turn and verify its displayed " +
      "tag.",
      "Compare both transmitter model numbers with the drawings.",
    ],
    answer: "C",
    why:
      "Only a separate stimulus through each installed path distinguishes a swap. A " +
      "controller simulation can pass with the field wiring reversed. The approved site " +
      "procedure defines how to perform the check.",
  },
  {
    domain: 6,
    topic: "Availability",
    chapter: 23,
    prompt:
      "During 400 scheduled production hours a controller outage stops the line for 6 hours, " +
      "and a separate drive outage stops it for 4. There are no other stops. What was " +
      "observed availability?",
    options: [
      "97.5%",
      "98.5%",
      "99.0%",
      "97.0%",
    ],
    answer: "A",
    why:
      "The outages do not overlap. Uptime is 400 − 6 − 4 = 390 hours. Observed availability " +
      "is uptime divided by scheduled time, so 390 ÷ 400 = 0.975. Counting only the longer " +
      "event gives 98.5%.",
  },
  {
    domain: 3,
    topic: "Cascade control",
    chapter: 2,
    prompt:
      "Steam pressure changes disturb jacket steam flow in seconds. Tank temperature reacts " +
      "minutes later. Both measurements are reliable. Which cascade arrangement can reject " +
      "that disturbance early?",
    options: [
      "Let temperature and flow independently drive the same valve.",
      "Use temperature to set the target for a faster steam flow loop.",
      "Use steam flow to set the target for a slower temperature loop.",
      "Average flow and temperature before sending them to one controller.",
    ],
    answer: "B",
    why:
      "The fast inner flow loop sees the disturbance first and adjusts the valve. The outer " +
      "temperature loop supplies its flow target. Reversing the loops would put the slow " +
      "measurement in the path that needs to respond first.",
  },
  {
    domain: 6,
    topic: "Trend diagnosis",
    chapter: 6,
    prompt:
      "On a test bench, a valve command ramps smoothly up and down. Measured stem position " +
      "repeatedly stays fixed, then jumps. Supply pressure is steady and an independent " +
      "gauge confirms the motion. What is the strongest lead?",
    options: [
      "A constant offset in the position display",
      "The historian storing too few decimal places",
      "A steady gain error in the flow transmitter",
      "Static friction in the valve assembly",
    ],
    answer: "D",
    why:
      "The physical stem holds until enough force builds to break it free. This " +
      "stick-and-slip pattern supports a friction investigation. A display offset or " +
      "rounding error cannot explain the independent observation.",
  },
  {
    domain: 4,
    topic: "Integral windup",
    chapter: 2,
    prompt:
      "A simulated PI controller clamps its output at 100%, but its integral term keeps " +
      "growing. After the error reverses, the output stays pinned for a long time. Which " +
      "change directly addresses the cause?",
    options: [
      "Add a longer filter to the measured value.",
      "Increase the integral gain during saturation.",
      "Use anti-windup logic tied to the output limits.",
      "Shorten the screen refresh interval.",
    ],
    answer: "C",
    why:
      "Clamping the final output alone can leave the integrator accumulating error. " +
      "Anti-windup can suspend integration in the direction of saturation or use the limited " +
      "output to unwind the internal state.",
  },
  {
    domain: 2,
    topic: "Interface requirements",
    chapter: 35,
    prompt:
      "Two vendors both quote a production count. One means good units per shift, the other " +
      "means all units since power-up. What should the team settle before detailed design?",
    options: [
      "The count definition, reset rules, data owner and acceptance examples",
      "The report colors, logo and dashboard layout",
      "The switch model and number of spare ports",
      "The purchase order sequence and invoicing terms",
    ],
    answer: "A",
    why:
      "The numbers can travel correctly and still mean different things. Agree on units, " +
      "exclusions, time boundaries, ownership and examples such as a rejected part just " +
      "before a shift change.",
  },
  {
    domain: 1,
    topic: "Discounted cash flow",
    chapter: 37,
    prompt:
      "A project costs $50,000 now and returns net cash of $30,000 at each of the next two " +
      "year-ends. At a 10% annual discount rate and zero residual value, what is its " +
      "approximate net present value?",
    options: [
      "−$413",
      "+$10,000",
      "+$54,545",
      "+$2,066",
    ],
    answer: "D",
    why:
      "Discount each inflow to today. $30,000 ÷ 1.10 + $30,000 ÷ 1.10² − $50,000 ≈ $2,066. " +
      "The $10,000 figure ignores when the cash arrives.",
  },
  {
    domain: 5,
    topic: "Loop checkout",
    chapter: 11,
    prompt:
      "At site checkout, a 0–100 °C linear instrument produces 4, 12 and 20 mA at the " +
      "correct test points. The analog input reports those currents correctly. The operator " +
      "display reads 0, 100 and 200 °C. What should be checked first?",
    options: [
      "Field wiring polarity",
      "Engineering range in the controller and display",
      "The transmitter zero adjustment",
      "The test source battery",
    ],
    answer: "B",
    why:
      "The raw current is correct at three points. The display has the correct zero but " +
      "twice the expected span. Trace where the raw input becomes engineering units and " +
      "check for an incorrect upper range or duplicate scaling.",
  },
  {
    domain: 3,
    topic: "Historian capacity",
    chapter: 34,
    prompt:
      "A historian stores 250 tags, each sampled twice a second. Every sample consumes 12 " +
      "bytes including its timestamp. With no compression or extra overhead, how much " +
      "storage is needed for 24 hours? Use decimal MB.",
    options: [
      "518.4 MB",
      "259.2 MB",
      "43.2 MB",
      "6,000 MB",
    ],
    answer: "A",
    why:
      "250 × 2 × 12 = 6,000 bytes per second. Multiply by 86,400 seconds per day, then " +
      "divide by 1,000,000 bytes per MB. The 259.2 MB choice counts only one sample per " +
      "second.",
  },
  {
    domain: 4,
    topic: "Factory testing",
    chapter: 11,
    prompt:
      "A sequence must abandon a fill request and log a timeout when feedback never arrives. " +
      "The factory test already proves a normal fill. Which extra case best verifies the " +
      "remaining requirement?",
    options: [
      "Repeat the normal fill at maximum simulated flow.",
      "Check the timeout setting against the design sheet.",
      "In the simulator, withhold feedback and check the exit state and event time.",
      "Review the alarm text with the operator.",
    ],
    answer: "C",
    why:
      "Exercise the exception path. Define the initial state and expected deadline, withhold " +
      "feedback in simulation, then verify both the state transition and event record. A " +
      "correct configured delay alone cannot prove the logic uses it.",
  },
  {
    domain: 6,
    topic: "Recovery evidence",
    chapter: 27,
    prompt:
      "A plant has nightly configuration backups. Management asks whether a failed " +
      "workstation can be returned to service within two hours. Which evidence most directly " +
      "answers that question?",
    options: [
      "A report showing each backup file has a recent date",
      "A timed restore on a representative spare, including functional checks",
      "A list of installed software revisions and license numbers",
      "A calculation of how fast the archive can be copied",
    ],
    answer: "B",
    why:
      "A usable recovery includes restoring dependencies, loading the correct project and " +
      "verifying operation. A timed rehearsal on a representative spare measures that whole " +
      "interval. A successful copy measures only one step.",
  },
  {
    domain: 1,
    topic: "Benefits baseline",
    chapter: 37,
    prompt:
      "A proposed changeover project promises to recover 20 minutes per change. The plant " +
      "runs three product families with very different changeovers. Which baseline gives the " +
      "most defensible annual estimate?",
    options: [
      "Multiply the longest changeover by last year's total production.",
      "Use the shortest observed changeover for every product family.",
      "Use the supplier's best result from its demonstration line.",
      "Measure representative change types and weight savings by expected frequency.",
    ],
    answer: "D",
    why:
      "An annual estimate needs both time saved per type and the number of times that type " +
      "occurs. Sum those products. Before valuing recovered time as new output, check that " +
      "the line constrains production and there is demand.",
  },
  {
    domain: 2,
    topic: "Estimate completeness",
    chapter: 38,
    prompt:
      "An approved project scope covers two panels, installation, integration and operator " +
      "training. A supplier quotes $80,000 for both panels and $12,000 for integration. " +
      "Installation is estimated at $18,000 and training at $5,000. What is the base " +
      "estimate before contingency?",
    options: [
      "$92,000",
      "$98,000",
      "$115,000",
      "$110,000",
    ],
    answer: "C",
    why:
      "Count each in-scope cost once. $80,000 + $12,000 + $18,000 + $5,000 = $115,000. The " +
      "$110,000 estimate omits training, and $92,000 covers only the supplier quote.",
  },
  {
    domain: 3,
    topic: "Differential pressure",
    chapter: 5,
    prompt:
      "An orifice flow calculation uses a differential pressure signal that is linear in " +
      "pressure. At full flow of 600 L/min the differential is 100 kPa. With constant " +
      "density and no prior square-root extraction, what flow corresponds to 36 kPa?",
    options: [
      "216 L/min",
      "360 L/min",
      "60 L/min",
      "464.8 L/min",
    ],
    answer: "B",
    why:
      "Flow is proportional to the square root of the pressure difference. The flow fraction " +
      "is √(36 ÷ 100) = 0.60. Multiply by 600 L/min. The 216 result assumes a linear flow " +
      "signal, and another square root would overstate flow.",
  },
  {
    domain: 5,
    topic: "Handover",
    chapter: 1,
    prompt:
      "The plant accepted a corrected display during site testing. The archived project " +
      "still contains the old display. Which action best prevents the defect from returning " +
      "during a later restore?",
    options: [
      "Archive the verified as-built project with its revision and acceptance evidence.",
      "Include a screenshot of the corrected display in the training slides.",
      "Retain the original factory build as the only recovery version.",
      "Record the new screen name in the shift log.",
    ],
    answer: "A",
    why:
      "A recovery uses the archived build. Reconcile the accepted running version with the " +
      "controlled backup, record the change and confirm the owner can retrieve it. A " +
      "screenshot cannot restore the configuration.",
  },
  {
    domain: 6,
    topic: "Change management",
    chapter: 27,
    prompt:
      "A production team requests a permanent change to a batch report calculation used by " +
      "quality staff. What should happen before the revision is released?",
    options: [
      "Use the last successful batch as the only acceptance case.",
      "Let the next shift decide whether older reports still compare.",
      "Replace the calculation in every historical report automatically.",
      "Assess affected uses, agree on test cases, obtain approval and plan rollback.",
    ],
    answer: "D",
    why:
      "A formula change can alter product comparisons and downstream decisions. Identify " +
      "affected users, preserve the revision history and define verification and recovery " +
      "before release. A single successful batch can miss boundary cases.",
  },
  {
    domain: 3,
    topic: "Communication media",
    chapter: 15,
    prompt:
      "Two buildings are 600 m apart. The design requires a direct Ethernet link, no " +
      "intermediate powered equipment and no conductive path through the link. Which medium " +
      "fits?",
    options: [
      "Shielded copper Ethernet with bonded ends",
      "All-dielectric optical fiber with transceivers rated for the distance",
      "Two copper cables connected by a powered repeater",
      "A continuous copper link with surge protection at both ends",
    ],
    answer: "B",
    why:
      "All-dielectric fiber has no metallic path and suitable optics can meet the specified " +
      "distance. Shielding and surge protection leave a conductive path. The repeater also " +
      "violates the power constraint.",
  },
  {
    domain: 2,
    topic: "Conflicting requirements",
    chapter: 39,
    prompt:
      "Operations requests a two-second trend interval. Quality needs to reconstruct " +
      "one-second events. The project budget assumes one sample every ten seconds. What " +
      "should the project lead do first?",
    options: [
      "Adopt the average of the three intervals.",
      "Select the cheapest option and record the exception after startup.",
      "Clarify event capture and display needs separately, assess cost, then obtain " +
      "agreement.",
      "Specify the fastest rate for every tag and revise costs at commissioning.",
    ],
    answer: "C",
    why:
      "Display refresh and event capture serve different needs. Discuss resolution, " +
      "retention and acceptance examples with both users, then price alternatives. Averaging " +
      "intervals gives no assurance that the short event can be reconstructed.",
  },
  {
    domain: 4,
    topic: "Event timestamps",
    chapter: 34,
    prompt:
      "A central collector receives buffered records from three PLCs after a communication " +
      "delay. Their clocks share a verified time base. Which data should the report sort on " +
      "to reconstruct event order within the clock resolution?",
    options: [
      "The time each PLC recorded the event",
      "The time the collector inserted the row",
      "The order of the PLCs in the polling list",
      "The duration of each communication delay",
    ],
    answer: "A",
    why:
      "Source timestamps preserve when the events were observed. Arrival time includes " +
      "buffering, network delay and polling order. Tied timestamps may need a sequence " +
      "number if a finer order matters.",
  },
  {
    domain: 1,
    topic: "Feasibility trials",
    chapter: 32,
    prompt:
      "A vision system must distinguish two nearly identical labels on reflective packaging " +
      "at line speed. The supplier has demonstrated only matte samples at low speed. Which " +
      "study best reduces the largest technical uncertainty before funding?",
    options: [
      "Compare the annual maintenance prices of three camera brands.",
      "Count the spare digital inputs in the existing panel.",
      "Draft a production operator training schedule.",
      "Trial representative labels at line speed and measure false accepts and rejects.",
    ],
    answer: "D",
    why:
      "The open question is whether the proposed inspection works under actual variation. " +
      "Use known good and defective samples, realistic lighting and speed, and agreed error " +
      "limits. Commercial comparisons cannot establish detection performance.",
  },
  {
    domain: 6,
    topic: "Critical spares",
    chapter: 29,
    prompt:
      "Only one spare can be stocked. Four component types have similar purchase costs and " +
      "failure rates. Which has the strongest case for a local spare?",
    options: [
      "An indicator with six installed spares and a one-day delivery time",
      "A redundant supply with a tested alternate source available nearby",
      "A unique line controller with no substitute and a 16-week lead time",
      "A printer used for optional reports and available the next day",
    ],
    answer: "C",
    why:
      "With comparable cost and likelihood, compare the production consequence and the time " +
      "exposed. A single point of failure with a long replenishment delay puts more " +
      "operating time at risk than a readily replaceable or redundant item.",
  },
  {
    domain: 3,
    topic: "I/O sizing",
    chapter: 12,
    prompt:
      "A panel must connect 70 analog inputs. The specification requires at least 20% of all " +
      "installed channels to remain unused after connection. Cards have 8 channels each. " +
      "What is the minimum card count?",
    options: [
      "11",
      "10",
      "9",
      "12",
    ],
    answer: "A",
    why:
      "Used capacity may be at most 80% of installed capacity. 70 ÷ 0.80 = 87.5 channels, so " +
      "choose 11 cards for 88 channels. That leaves 18 ÷ 88 = 20.45% free. Ten cards leave " +
      "only 12.5% free.",
  },
  {
    domain: 4,
    topic: "Data quality",
    chapter: 19,
    prompt:
      "An operator screen receives a stale quality flag for a tank level. The approved " +
      "display standard allows a last known value only if the operator can tell it is stale " +
      "and when it was valid. What should the display show?",
    options: [
      "A green number until the next good update",
      "The last value, a visible stale label and its last valid time",
      "Zero until the data connection recovers",
      "A blank value with the current computer time",
    ],
    answer: "B",
    why:
      "A label and last valid timestamp distinguish old data from a live reading without " +
      "relying on color. Substituting zero invents a measurement. A current timestamp would " +
      "suggest the sample was recent.",
  },
  {
    domain: 5,
    topic: "Site discrepancies",
    chapter: 11,
    prompt:
      "An approved site test requires a status change within 2 seconds. One station takes 5 " +
      "seconds, although the other stations pass. What is the defensible way to close this " +
      "test?",
    options: [
      "Average the station response times and compare the mean to 2 seconds.",
      "Use the factory result in place of the failed site measurement.",
      "Mark the test passed and list the delay as a training issue.",
      "Log the failure, resolve its cause and repeat the affected test with recorded " +
      "results.",
    ],
    answer: "D",
    why:
      "The criterion applies to each station. Keep the failed result traceable, address the " +
      "cause and document the retest against the agreed requirement. An average can hide a " +
      "failing endpoint.",
  },
  {
    domain: 6,
    topic: "Training outcomes",
    chapter: 18,
    prompt:
      "After several incorrect product selections, a supervisor wants evidence that " +
      "operators can choose and verify the right recipe. Which outcome measures the skill " +
      "most directly?",
    options: [
      "All operators sign an attendance sheet.",
      "Each operator identifies the recipe screen on a diagram.",
      "Each operator selects and verifies the correct revision for three simulated orders.",
      "The instructor demonstrates all recipe screens within an hour.",
    ],
    answer: "C",
    why:
      "The outcome specifies the task, the conditions and observable performance. Attendance " +
      "and recognition do not establish that the operator can match an order to the correct " +
      "revision.",
  },
  {
    domain: 3,
    topic: "Boundary testing",
    chapter: 13,
    prompt:
      "A status flag must turn on at or above 80%, stay on until the value is at or below " +
      "75%, then turn off. Starting with the flag off, which sequence tests both exact " +
      "thresholds and the effect of prior state at 77%?",
    options: [
      "74 → 76 → 78 → 79 → 81",
      "77 → 80 → 77 → 75 → 77",
      "80 → 81 → 82 → 81 → 80",
      "75 → 74 → 73 → 74 → 75",
    ],
    answer: "B",
    why:
      "The expected states are off, on, on, off, off. At 77% the flag depends on whether it " +
      "entered the band from above or below. Testing 80% and 75% exactly also exposes " +
      "incorrect strict comparisons.",
  },
];
