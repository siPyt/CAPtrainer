# CAPtrainer

An offline study tool for the ISA Certified Automation Professional (CAP) exam.
The 30 original questions cover the six domains in
[ISA's exam outline](https://www.isa.org/certification/cap/body-of-knowledge).

## Start here

Open `index.html` in a browser. If you're on GitHub, download the ZIP and extract the
whole folder first. No installation or account is needed. For a paper copy of questions
1–6, [open the first session worksheet](CAP-first-session.pdf). Answers are on page two.

| Session | Practice | Review |
| --- | --- | --- |
| 1 · 40 min | Questions 1–6, one from each domain | Explain a difficult answer aloud. |
| 2 · 40 min | Questions 7–18 | Revisit one missed topic and try a follow-up exercise. |
| 3 · 40 min | Questions 19–30 | Open **Study plan** and choose two topics for next week. |

If another hour is available, wait a day and use **Retry missed** without your notes.
Change one condition in a problem and explain whether the answer changes.

## Fourth-edition chapter practice

Open [chapters.html](chapters.html) locally for 39 original exercises with worked answers.
The suggested sequence groups three chapters per week over 13 weeks. You can jump to any
topic from the chapter selector or from a checked diagnostic answer. Your review marks
are saved separately from the diagnostic score in your browser.

The reading references use the published contents of [A Guide to the Automation Body of
Knowledge, Fourth Edition][book]. The printed page numbers identify chapter starts.
The lesson headings and suggested matches are independent study aids. They have not been
checked against the full text. The trainer works offline and does not access an ebook account.

In a 40-minute session, spend 15 minutes on the idea, 15 solving and checking the exercise,
then 10 changing one assumption and explaining the result. For example, try
[Chapter 5 on transmitter scaling](chapters.html#chapter-5) after question 1.

## Interpreting the results

- Pick an answer and select **Check answer** to see the reasoning. **I'm not sure** records
  a miss and reveals the solution. Unanswered questions stay out of the score.
- **Study plan** shows first attempts. Review priority equals the domain's exam weight
  multiplied by missed questions divided by all practice questions in that domain.
  The sample is too small to predict an exam result.
- First attempts stay in the same browser profile on this device when storage is available.
  Moving the folder, clearing browser data or using private browsing may lose progress.
  Use **Print study plan** to save a copy. Retry scores last only for the current session.

## Exam and study references

- Review [eligibility](https://www.isa.org/certification/cap/requirements) and
  [testing windows](https://www.isa.org/certification/cap/testing) before picking an exam date.
- ISA publishes its own [exam preparation materials][prep].
- For Q1 and Q12, see [NI on current signal scaling][scale]. For Q7, see
  [Control Guru on cascade loops][cascade]. For Q9, see [MathWorks on anti-windup][windup].
- For Q18, see [ISA's differential pressure example][dp].

[prep]: https://www.isa.org/certification/cap/exam-preparation
[book]: https://doi.org/10.1002/9781394402205
[scale]: https://knowledge.ni.com/KnowledgeArticleDetails?id=kA00Z000000PASfSAO
[cascade]: https://controlguru.com/the-cascade-control-architecture/
[windup]:
  https://www.mathworks.com/help/simulink/slref/anti-windup-control-using-a-pid-controller.html
[dp]: https://www.isa.org/web/acom/article/evaluation-question
