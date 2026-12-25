"use strict";

// Print chapter starts from the fourth edition, https://doi.org/10.1002/9781394402205.
// The headings, exercises and solutions are independent study material.
const chapters = [
  {
    number: 1,
    page: 3,
    title: "Trace an instrument tag",
    idea:
      "A piping and instrumentation diagram shows how equipment and instruments relate to " +
      "the process. A loop drawing follows an individual signal through devices and " +
      "terminals.",
    prompt:
      "The operator sees a pressure value but the project team needs to identify its cabinet " +
      "terminals. Which drawing would you start with, and how would you check the tag?",
    solution:
      "Use the current loop drawing to trace the instrument tag to its terminals. " +
      "Cross-check the tag and service on the process diagram and the channel on the I/O " +
      "list. Resolve revision conflicts before drawing a conclusion.",
  },
  {
    number: 2,
    page: 19,
    title: "Choose the faster loop",
    idea:
      "In cascade control, the outer controller supplies a target to an inner loop. A good " +
      "inner variable responds quickly to the disturbances you want to reject.",
    prompt:
      "A tank outlet flow responds in seconds. Tank level takes minutes to respond. If a " +
      "flow disturbance affects the level, which controller should set the other " +
      "controller’s target?",
    solution:
      "Use level as the outer loop and flow as the inner loop. The level controller sets the " +
      "outlet flow target. The faster flow loop can respond before level drifts far.",
  },
  {
    number: 3,
    page: 37,
    title: "Separate recipes from equipment",
    idea:
      "A batch recipe specifies what the batch needs. Reusable equipment logic handles how " +
      "the equipment carries out a task within its specified capabilities.",
    prompt:
      "Three products all use a mixing phase but require different mixing durations. What " +
      "should vary by recipe? What should stay with the equipment?",
    solution:
      "Use a recipe parameter for the requested duration. Keep equipment-specific " +
      "sequencing, feedback checks and completion reporting with the reusable mixing phase.",
  },
  {
    number: 4,
    page: 49,
    title: "Distinguish repeatability from bias",
    idea:
      "Measurements can cluster tightly while consistently missing a reference. A small " +
      "spread says little about a systematic offset.",
    prompt:
      "A reference reads 50.00 units. A meter repeatedly reads 50.39, 50.40 and 50.41. " +
      "Estimate the mean error and range. What remains unknown?",
    solution:
      "Mean error is +0.40 units. Range is 0.02 units. The readings repeat closely but show " +
      "an apparent bias. Three points at one level do not establish uncertainty across the " +
      "full span.",
  },
  {
    number: 5,
    page: 59,
    title: "Scale a transmitter signal",
    idea:
      "For a linear 4–20 mA signal, subtract 4 mA and divide by the 16 mA span. Multiply " +
      "that fraction by the engineering span, then add the lower range value.",
    prompt:
      "A transmitter covers −30 to 90 °C. What temperature does 10 mA represent? What " +
      "current represents 60 °C?",
    solution:
      "The signal fraction is 6 ÷ 16 = 0.375. The temperature is −30 + 0.375 × 120 = 15 °C. " +
      "For the reverse calculation, (60 + 30) ÷ 120 = 0.75, so the current is 4 + 16 × 0.75 " +
      "= 16 mA.",
  },
  {
    number: 6,
    page: 85,
    title: "Compare command and valve travel",
    idea:
      "A controller output requests a position. Measured travel reports what the actuator " +
      "achieved. The difference can help separate mechanical effects from process changes.",
    prompt:
      "In a bench test, commanded travel moves from 30% to 36% in small steps. Measured " +
      "travel holds at 30% and then jumps to 36%. What would you investigate, and what " +
      "observation could challenge your diagnosis?",
    solution:
      "Investigate sticking or friction in the assembly. Compare independent travel evidence " +
      "with position feedback. If physical travel is smooth but the reported value jumps, " +
      "examine the feedback measurement first.",
  },
  {
    number: 7,
    page: 99,
    title: "Account for sample delay",
    idea:
      "An analyzer can report an accurate value for a sample that left the process some time " +
      "ago. Estimate the transport and analysis delays separately.",
    prompt:
      "A sample line holds 1.5 L. Flow is 0.5 L/min. The analyzer needs another 45 seconds. " +
      "Estimate total delay assuming plug flow and no other delays.",
    solution:
      "Transport takes 1.5 ÷ 0.5 = 3 minutes. Add 45 seconds for a total of 3 minutes 45 " +
      "seconds. A change in process composition will reach the report later than it occurs.",
  },
  {
    number: 8,
    page: 113,
    title: "Estimate motor speed",
    idea:
      "For an AC motor with P poles, synchronous speed in rpm is 120 times frequency in " +
      "hertz divided by P. An induction motor driving a load usually runs below synchronous " +
      "speed.",
    prompt:
      "For a four-pole motor at 50 Hz, calculate synchronous speed. What is shaft speed if " +
      "slip is 2%?",
    solution:
      "120 × 50 ÷ 4 = 1,500 rpm. With 2% slip, shaft speed is 1,500 × 0.98 = 1,470 rpm. A " +
      "calculated synchronous speed alone does not give the actual shaft speed.",
  },
  {
    number: 9,
    page: 135,
    title: "Read a circuit schedule",
    idea:
      "A device tag, cable identifier and terminal reference describe different parts of the " +
      "same connection. Match each identifier to its drawing before diagnosing a " +
      "discrepancy.",
    prompt:
      "A drawing routes cable C17 to panel P2. The cable schedule routes it to P3. What " +
      "information would you collect before closing the documentation issue?",
    solution:
      "Record the drawing and schedule revisions, cable endpoints, tags and terminal " +
      "references. Compare the approved records with documented field verification and " +
      "obtain an authorized disposition of the conflict.",
  },
  {
    number: 10,
    page: 155,
    title: "Evaluate equipment documentation",
    idea:
      "A device’s electrical rating alone cannot establish suitability for a classified " +
      "location. The application and certification records must agree.",
    prompt:
      "A proposed replacement matches the old device’s voltage and signal. What evidence is " +
      "still missing before a qualified reviewer can assess suitability?",
    solution:
      "The reviewer needs the area classification, applicable certification and markings, " +
      "environmental ratings and any conditions of use. A matching signal and supply alone " +
      "leave those questions open.",
  },
  {
    number: 11,
    page: 169,
    title: "Identify what a test proves",
    idea:
      "A simulation can demonstrate software behavior. An installed loop test also exercises " +
      "physical signal routing and field identification.",
    prompt:
      "A factory simulation passed, but the installed instrument tag produces a response on " +
      "the wrong screen. What does the factory result establish, and what evidence is " +
      "missing?",
    solution:
      "The simulation establishes behavior from its injection point. The installed path " +
      "still needs an approved point-to-point test record linking the physical tag, " +
      "controller channel and displayed point.",
  },
  {
    number: 12,
    page: 183,
    title: "Size an I/O rack",
    idea:
      "When a spare percentage applies to total installed capacity, divide used points by " +
      "the permitted utilization. Round up to complete modules.",
    prompt:
      "A controller needs 50 digital inputs. At least 25% of installed channels must stay " +
      "free. Modules have 16 inputs each. How many modules are required?",
    solution:
      "50 ÷ 0.75 = 66.67 channels, so select five modules. That gives 80 channels with 30 " +
      "free. Four modules leave 14 of 64 free, only 21.875%.",
  },
  {
    number: 13,
    page: 189,
    title: "Trace changing Boolean inputs",
    idea:
      "A rising-edge event occurs when the previous value was false and the current value is " +
      "true. A level condition acts on every scan where it is true.",
    prompt:
      "Starting from false, a PLC samples 1, 1, 0, 0, 1, 1, 1. How many increments would an " +
      "edge counter and a level-based increment produce?",
    solution:
      "Rising edges occur on scans 1 and 5, producing two counts. Five scans are true, so an " +
      "unconditional increment on each true scan would produce five counts.",
  },
  {
    number: 14,
    page: 217,
    title: "Locate control functions",
    idea:
      "A distributed control system can separate controller execution from supervision and " +
      "history collection. Use the configuration to identify where each function actually " +
      "runs.",
    prompt:
      "A workstation loses its trend display while independently recorded controller outputs " +
      "continue to change. Does this prove the control algorithm stopped?",
    solution:
      "No. The workstation or data path could have failed while the controller continued to " +
      "execute. Compare time-aligned controller diagnostics, independent measurements and " +
      "display quality before concluding where the problem occurred.",
  },
  {
    number: 15,
    page: 235,
    title: "Interpret remote readings",
    idea:
      "A supervisory system may receive buffered readings well after a remote site sampled " +
      "them. A source timestamp and a reception timestamp answer different questions.",
    prompt:
      "A remote tank reading is stamped 09:42 and arrives at 09:50. Both clocks are " +
      "synchronized. How old is it on arrival, and how should its age be communicated?",
    solution:
      "It is eight minutes old on arrival. Show the source time and data quality so that an " +
      "operator can judge freshness against the application's requirements.",
  },
  {
    number: 16,
    page: 245,
    title: "Estimate a time constant",
    idea:
      "For an ideal first-order step response, one time constant after the response begins, " +
      "the output has moved about 63.2% of its final change.",
    prompt:
      "A simulated temperature rises from 20 to 70 °C. It begins moving 5 seconds after a " +
      "step and reaches 51.6 °C at 25 seconds. Estimate dead time and time constant.",
    solution:
      "The rise at 51.6 °C is 31.6 out of 50 °C, or 63.2%. Dead time is 5 seconds. Subtract " +
      "this from 25 seconds to obtain a 20-second time constant.",
  },
  {
    number: 17,
    page: 261,
    title: "Use a measured disturbance",
    idea:
      "Feedforward uses information about a disturbance to anticipate its effect. Feedback " +
      "corrects error that remains after the prediction.",
    prompt:
      "An upstream flow meter sees a change long before an outlet temperature sensor " +
      "responds. What does this measurement offer, and why retain temperature feedback?",
    solution:
      "The flow measurement can inform a feedforward calculation before the outlet " +
      "temperature changes. Feedback remains useful because the model is approximate and " +
      "other disturbances may be unmeasured.",
  },
  {
    number: 18,
    page: 281,
    title: "Test a training outcome",
    idea:
      "A learning objective becomes assessable when it names an observable action, the " +
      "conditions and a criterion for success.",
    prompt:
      "Replace “understand the trend display” with an objective an instructor can score in a " +
      "simulator.",
    solution:
      "One example is to identify which variable changed first in three simulated events, " +
      "giving the tag and onset time within one sample interval in all three cases. The " +
      "instructor can compare each response with a known trace.",
  },
  {
    number: 19,
    page: 289,
    title: "Make data quality visible",
    idea:
      "A displayed number needs context such as units, quality and freshness. Using more " +
      "than color makes an abnormal state easier to recognize.",
    prompt:
      "Two adjacent values both read 42%. One is current. The other last updated 12 minutes " +
      "ago and has bad quality. How should the display distinguish them?",
    solution:
      "Use an explicit quality label and last valid timestamp for the stale reading, " +
      "following the site display standard. A static number in another color alone does not " +
      "describe when the signal stopped updating.",
  },
  {
    number: 20,
    page: 303,
    title: "Separate events from alarms",
    idea:
      "An operator alarm should point to an abnormal condition requiring a timely response. " +
      "An event log can preserve routine changes for later review.",
    prompt:
      "A normal shift report finishes successfully every hour. No operator action is " +
      "required. Would you propose an alarm or an event? What would change the decision?",
    solution:
      "Log an event if a record is needed. A failed report could merit an alarm if a defined " +
      "operator action is needed within a specified time to avoid a consequence. Review that " +
      "case against the alarm philosophy.",
  },
  {
    number: 21,
    page: 313,
    title: "Distinguish a deviation from its cause",
    idea:
      "In a hazard and operability study, a deviation describes how behavior differs from " +
      "design intent. The team considers causes, consequences and existing safeguards " +
      "separately.",
    prompt:
      "Classify these three entries from a hypothetical cooling study. The pump stopped, " +
      "there is no cooling flow, and the product temperature rises.",
    solution:
      "The stopped pump is a possible cause. No cooling flow is the deviation. The " +
      "temperature rise is a possible consequence. The team would separately document " +
      "applicable safeguards and open actions.",
  },
  {
    number: 22,
    page: 323,
    title: "Identify a safety function’s scope",
    idea:
      "A safety instrumented function involves sensing, a decision and a final physical " +
      "action. The safety requirements define the intended response.",
    prompt:
      "A test report documents only the result of a logic simulation. Which portions of the " +
      "function cannot be inferred from that result?",
    solution:
      "The simulation alone does not establish actual sensor response, installed signal " +
      "paths or the final element’s physical response. A qualified team must evaluate the " +
      "evidence against the approved requirements and test plan.",
  },
  {
    number: 23,
    page: 341,
    title: "Calculate availability",
    idea:
      "Reliability concerns performing a function over an interval. Availability also " +
      "depends on how long restoration takes. For observed availability, count each lost " +
      "interval once.",
    prompt:
      "Two units each fail twice over 1,000 scheduled hours. Unit A loses 4 hours in total " +
      "and B loses 20 hours. Compare their observed availabilities.",
    solution:
      "A is available for 996 ÷ 1,000 = 99.6%. B is available for 980 ÷ 1,000 = 98%. The " +
      "same failure count produced different downtime.",
  },
  {
    number: 24,
    page: 353,
    title: "Follow a current signal",
    idea:
      "A current signal passing through a known resistance creates a voltage according to V " +
      "= I × R. Convert milliamps to amps first.",
    prompt:
      "In an ideal circuit model, a 4–20 mA signal passes through 250 Ω. What voltages " +
      "correspond to 4, 12 and 20 mA?",
    solution:
      "Multiply 0.004, 0.012 and 0.020 A by 250 Ω. The corresponding voltages are 1, 3 and 5 " +
      "V. The midpoint is 3 V because the bottom of the range is 1 V.",
  },
  {
    number: 25,
    page: 363,
    title: "Compare update intervals",
    idea:
      "An update interval sets a limit on how promptly a change can be reported. " +
      "Communication delay and missed transmissions can add further time.",
    prompt:
      "A wireless sensor samples and sends once every 30 seconds. A change occurs 2 seconds " +
      "after the last sample. With 1 second of delivery delay and no losses, when will the " +
      "change be visible?",
    solution:
      "The next sample is 28 seconds away and delivery takes another second. The change " +
      "appears about 29 seconds after it occurred, assuming it persists until sampling.",
  },
  {
    number: 26,
    page: 373,
    title: "Match privileges to a job",
    idea:
      "Least privilege limits an account to the functions necessary for its assigned work. " +
      "Separate authorization decisions from the records used to audit them.",
    prompt:
      "A planner needs historical production totals for monthly reporting. What access fits " +
      "that task, and what record would support a later review?",
    solution:
      "A read-only role limited to the required reports fits the job. Record the role owner, " +
      "approved scope and review date. Controller configuration permissions are outside the " +
      "stated reporting need.",
  },
  {
    number: 27,
    page: 391,
    title: "Demonstrate recoverability",
    idea:
      "A backup file shows that data was copied. A restore rehearsal tests whether the " +
      "required service can be recovered in the available time.",
    prompt:
      "A rehearsal takes 20 minutes to provision a spare, 25 to restore and 18 to verify " +
      "operation. The target is one hour. Did it pass?",
    solution:
      "The sequential steps total 63 minutes. The target was missed by 3 minutes. Counting " +
      "only the restore would hide provisioning and verification time.",
  },
  {
    number: 28,
    page: 403,
    title: "Localize a scaling error",
    idea:
      "Compare expected and observed values at successive points in a signal path. A correct " +
      "value at one boundary helps narrow the search.",
    prompt:
      "A simulated input should read 0, 50 and 100 units. Controller values agree, but one " +
      "display reads 10, 60 and 110. What type of error is present, and where would you look " +
      "first?",
    solution:
      "Each displayed value is high by 10 units. Start with the display tag, transformation " +
      "and offset downstream of the correct controller data. A pure gain error would " +
      "typically change with the input.",
  },
  {
    number: 29,
    page: 415,
    title: "Prioritize spare parts",
    idea:
      "The value of a spare depends on the effect of losing its function, time to replace " +
      "it, failure likelihood and substitute options.",
    prompt:
      "Two equally priced parts fail equally often. One can stop the entire line for four " +
      "weeks. The other has an installed alternate. Which spare deserves review first and " +
      "why?",
    solution:
      "Review the line-stopping part first. Its unrecovered production exposure is larger " +
      "under the stated assumptions. Check repair time, interchangeability and any shared " +
      "inventory before finalizing the decision.",
  },
  {
    number: 30,
    page: 427,
    title: "Translate rotation into travel",
    idea:
      "A mechanical transmission converts motor movement into machine movement. Track the " +
      "units through each drive ratio and the screw lead.",
    prompt:
      "A motor turns 12 revolutions. A reducer requires three motor revolutions per screw " +
      "revolution. The screw advances 5 mm per revolution. Ignore backlash. What is the " +
      "linear travel?",
    solution:
      "12 motor revolutions produce 4 screw revolutions. Multiply by the 5 mm lead for 20 mm " +
      "of travel.",
  },
  {
    number: 31,
    page: 437,
    title: "Estimate motion distance",
    idea:
      "On a speed versus time plot, the area under the curve gives displacement. Include the " +
      "acceleration and deceleration periods.",
    prompt:
      "An axis ramps linearly from rest to 0.4 m/s in one second, holds speed for two " +
      "seconds, then ramps uniformly to rest in one second. How far does it travel?",
    solution:
      "Each ramp contributes 0.5 × 1 × 0.4 = 0.2 m. The constant-speed portion adds 0.8 m. " +
      "Total travel is 1.2 m.",
  },
  {
    number: 32,
    page: 449,
    title: "Measure inspection errors",
    idea:
      "False rejects are good items rejected by inspection. False accepts are defective " +
      "items that pass. Calculate each rate within the corresponding known population.",
    prompt:
      "A camera rejects 9 of 900 good packages and passes 4 of 100 defective packages. What " +
      "are the two error rates?",
    solution:
      "The false reject rate is 9 ÷ 900 = 1%. The false accept rate is 4 ÷ 100 = 4%. " +
      "Dividing both counts by the entire sample conceals the difference.",
  },
  {
    number: 33,
    page: 461,
    title: "Check a building schedule",
    idea:
      "A schedule expresses when a building system is expected to operate. Comparing actual " +
      "runtime with occupancy can reveal exceptions worth investigating.",
    prompt:
      "A unit runs from 06:00 to 20:00 on five weekdays. Occupancy is 08:00 to 18:00. How " +
      "many operating hours fall outside occupancy, and why might they be justified?",
    solution:
      "There are four extra hours per weekday, or 20 per week. Warm-up, ventilation and " +
      "other approved requirements may explain them. The time difference alone is not an " +
      "energy savings estimate.",
  },
  {
    number: 34,
    page: 471,
    title: "Budget historian storage",
    idea:
      "Multiply tag count by samples per second and bytes per sample to find bytes per " +
      "second. Use the retention period to estimate total storage.",
    prompt:
      "A historian stores 100 tags every five seconds. Each record takes 20 bytes. Estimate " +
      "30 days in decimal GB before overhead and compression.",
    solution:
      "100 ÷ 5 = 20 records per second. At 20 bytes each, 400 bytes/s × 86,400 s/day × 30 " +
      "days = 1,036,800,000 bytes, or 1.0368 GB.",
  },
  {
    number: 35,
    page: 485,
    title: "Reconcile production records",
    idea:
      "A shared definition of a good unit, a time boundary and an order identifier can " +
      "matter as much as the connection between systems.",
    prompt:
      "An order log records 500 completed parts. A quality system shows 480 released and 20 " +
      "awaiting review. Does the difference prove a transfer error?",
    solution:
      "No. The status totals reconcile to 500. Check that both reports refer to the same " +
      "order and time boundary and that completed and released have distinct agreed " +
      "meanings.",
  },
  {
    number: 36,
    page: 499,
    title: "Break down equipment effectiveness",
    idea:
      "Overall equipment effectiveness multiplies availability, performance and quality. Use " +
      "each ratio once and preserve its denominator.",
    prompt:
      "A line has 90% availability, 80% performance and 95% quality for the same period. " +
      "What is its overall equipment effectiveness? Which equal percentage-point gain would " +
      "help most?",
    solution:
      "0.90 × 0.80 × 0.95 = 68.4%. A one-point increase in performance adds 0.855 percentage " +
      "points to the product, more than the same increase in either other factor. Check " +
      "costs before selecting a project.",
  },
  {
    number: 37,
    page: 513,
    title: "Test a project justification",
    idea:
      "Simple payback divides the installed investment by annual net cash benefit. Keep " +
      "recurring expenses separate from the initial cost.",
    prompt:
      "A project costs $84,000 and saves $3,000 per month before $8,000 annual support. How " +
      "long is payback? What if only 75% of forecast savings are achieved?",
    solution:
      "Net annual benefit is $36,000 − $8,000 = $28,000, giving 3 years. At 75% of forecast " +
      "the net is $27,000 − $8,000 = $19,000, so payback extends to about 4.42 years.",
  },
  {
    number: 38,
    page: 523,
    title: "Find a schedule constraint",
    idea:
      "When parallel tasks must both finish before the next task starts, the longer path " +
      "determines the earliest start. A shorter path may have some flexibility.",
    prompt:
      "Panel fabrication takes 10 days and programming takes 7, both starting together. " +
      "Integration needs both and takes 3 days. What is the shortest duration? What if " +
      "programming runs 2 days late?",
    solution:
      "Integration starts after day 10 and finishes at the end of day 13. Programming could " +
      "take up to 10 days without delaying the finish. A two-day delay makes it nine days " +
      "and leaves one day of flexibility.",
  },
  {
    number: 39,
    page: 543,
    title: "Resolve conflicting expectations",
    idea:
      "People can use the same word for different outcomes. Ask for a concrete example and a " +
      "measurable acceptance condition before recording a decision.",
    prompt:
      "Production wants a fast report. Quality wants late adjustments captured. What two " +
      "questions could establish a useful agreement?",
    solution:
      "Ask when a provisional report must be visible and what determines when the final " +
      "report is approved. Agree on labels, deadlines, the responsible owner and a worked " +
      "example involving a late adjustment.",
  },
];

function chapterReference(number) {
  const chapter = chapters[number - 1];
  return "Ch. " + chapter.number + " · starts on p. " + chapter.page;
}
