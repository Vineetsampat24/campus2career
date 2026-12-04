import { APTITUDE_CATEGORIES } from './aptitudeSoftBank.js';
import { COMPANY_SOFT_APTITUDE_QUESTIONS } from './companyQuestions.js';

const WORKPLACE_CATEGORIES = [
  {
    id: 'Communication',
    summary: 'Clear written, verbal, and stakeholder communication in engineering teams.',
    guidelines: [
      'Use the BLUF method (Bottom Line Up Front) before diving into technical details.',
      'Adapt technical jargon to your audience—focus on user impact with non-technical stakeholders.',
      'Confirm shared understanding by recapping owners and deadlines at the end of meetings.',
    ],
    questions: [
      {
        q: 'A non-technical client asks why a release is delayed by 2 days due to database migration locks. How should you reply?',
        options: [
          'Read out raw SQL lock wait logs and schema tracebacks.',
          'State the revised date upfront, explain the data-safety reason simply, and share the next update time.',
          'Wait until deployment finishes before mentioning the delay.',
        ],
        best: 1,
        explanation: 'Leading with the new timeline and plain-language impact builds trust without overwhelming non-technical stakeholders.',
      },
      {
        q: 'You receive an ambiguous Slack message from a teammate late in the day. What is the best way to clarify?',
        options: [
          'Guess what they meant and start coding immediately.',
          'Reply with 2 concise bullet questions summarizing your understanding and asking them to confirm.',
          'Send a single "??" reaction and wait.',
        ],
        best: 1,
        explanation: 'Proposing your understanding in bullet points lets them confirm or correct in seconds.',
      },
      {
        q: 'When reporting a production bug in a team channel, what information should come first?',
        options: [
          'Who wrote the buggy commit.',
          'User impact, severity, affected feature, and current mitigation status.',
          'A 400-line raw server stack trace without summary.',
        ],
        best: 1,
        explanation: 'Impact and current status allow the team to triage and coordinate immediately.',
      },
      {
        q: 'In an interview, the interviewer asks a question you do not fully understand. What should you do?',
        options: [
          'Talk fast about a random related topic hoping to hit the answer.',
          'Politely paraphrase what you think they are asking and confirm before answering.',
          'Say nothing and ask to skip.',
        ],
        best: 1,
        explanation: 'Clarifying requirements is a positive signal in engineering interviews.',
      },
      {
        q: 'How should you structure a status update email to a manager?',
        options: [
          'Chronological diary of every meeting you attended.',
          'Completed items, in-progress work, blockers needing help, and next milestones.',
          'One vague sentence saying "Working on backend."',
        ],
        best: 1,
        explanation: 'Structured status updates make progress and blockers scannable in 15 seconds.',
      },
      {
        q: 'A teammate shares an idea in a meeting that has a major edge-case flaw. How do you bring it up?',
        options: [
          'Say "That will never work" in front of everyone.',
          'Acknowledge the strength of the approach and ask how it handles that specific edge case.',
          'Stay silent and complain afterward.',
        ],
        best: 1,
        explanation: 'Curious, objective framing keeps collaboration safe while catching risks early.',
      },
      {
        q: 'When leaving a code review comment on a pull request, what tone is most effective?',
        options: [
          'Focus on the code behavior, explain why a change helps, and suggest a clear alternative.',
          'Use "Why did you write it like this?" on every line.',
          'Approve without reading to avoid conflict.',
        ],
        best: 0,
        explanation: 'Constructive, specific feedback improves code quality without feeling personal.',
      },
      {
        q: 'You realize you cannot meet a deadline you committed to earlier. When do you communicate it?',
        options: [
          'Five minutes after the deadline passes.',
          'As soon as you spot the risk, along with a revised ETA and options to reduce scope.',
          'Only if the manager asks.',
        ],
        best: 1,
        explanation: 'Early escalation gives the team time to adjust plans smoothly.',
      },
      {
        q: 'During a remote video call, your audio lags while someone else is speaking. What is best practice?',
        options: [
          'Keep talking over them anyway.',
          'Mute yourself when listening, wait for a pause, or use chat to signal a question.',
          'Turn off your call without notifying anyone.',
        ],
        best: 1,
        explanation: 'Good remote etiquette prevents cross-talk and keeps calls productive.',
      },
      {
        q: 'What makes a technical README or documentation truly helpful for new joiners?',
        options: [
          'Writing every internal history story since day one.',
          'Clear prerequisites, copy-pasteable setup steps, environment variables, and architecture overview.',
          'Only listing the project title.',
        ],
        best: 1,
        explanation: 'Actionable onboarding docs help teammates become productive quickly.',
      },
      {
        q: 'When answering "Tell me about yourself" in a job interview, what should you focus on?',
        options: [
          'Your childhood hobbies and unrelated school grades.',
          'A crisp 60–90 second arc: current skills, key relevant project/impact, and why this role excites you.',
          'Reading your resume word-for-word.',
        ],
        best: 1,
        explanation: 'A tailored, concise pitch connects your background directly to the role.',
      },
      {
        q: 'A colleague misunderstands your written Slack tone as angry. What should you do?',
        options: [
          'Ignore it and send shorter messages.',
          'Hop on a quick 2-minute call or clarify warmly in text that no offense was intended.',
          'Defend your wording aggressively.',
        ],
        best: 1,
        explanation: 'Quick voice alignment resolves text tone misunderstandings immediately.',
      },
      {
        q: 'Which phrasing is clearest when requesting help from a senior engineer?',
        options: [
          '"My code is broken, please fix."',
          '"Getting 401 on /api/analyze; verified JWT header is sent and checked authMiddleware—here is the error log. Any pointers?"',
          '"Hey, are you free?" with no context.',
        ],
        best: 1,
        explanation: 'Sharing what you already tried saves time and shows strong debugging ownership.',
      },
      {
        q: 'What is active listening during a stakeholder discovery call?',
        options: [
          'Planning your rebuttal while the client talks.',
          'Taking notes, asking follow-up questions, and summarizing key requirements back to confirm accuracy.',
          'Checking emails on a second monitor.',
        ],
        best: 1,
        explanation: 'Reflecting key points back prevents costly requirement mismatches.',
      },
      {
        q: 'You disagree with a product manager’s priority order. How do you communicate your view?',
        options: [
          'Refuse to work on the assigned ticket.',
          'Share the technical dependencies or user risks objectively and propose an alternative sequence.',
          'Complain in a separate private chat.',
        ],
        best: 1,
        explanation: 'Framing trade-offs around user and delivery impact helps PMs make informed calls.',
      },
      {
        q: 'How should you handle an interview question when you genuinely do not know the answer?',
        options: [
          'Invent fake technical terms confidently.',
          'Be honest about the gap, share how you would reason through or look it up, and relate to what you do know.',
          'Freeze silently for two minutes.',
        ],
        best: 1,
        explanation: 'Honesty plus structured problem-solving beats bluffing every time.',
      },
      {
        q: 'Before sending an important announcement to a cross-functional group, you should:',
        options: [
          'Write a single 800-word wall of text.',
          'Add a clear subject line, bold key dates/actions, and keep paragraphs short.',
          'Send 15 separate one-word messages.',
        ],
        best: 1,
        explanation: 'Visual hierarchy ensures busy readers catch deadlines and action items.',
      },
      {
        q: 'When giving feedback to a peer on a demo, what is the strongest approach?',
        options: [
          'Only say "Looks fine."',
          'Highlight what worked well specifically, then offer 1–2 concrete suggestions for improvement.',
          'Point out every tiny flaw without mentioning positives.',
        ],
        best: 1,
        explanation: 'Balanced, specific feedback motivates peers and drives real polish.',
      },
      {
        q: 'In asynchronous remote teams, why is writing decisions down in a shared doc essential?',
        options: [
          'It creates unnecessary paperwork.',
          'It prevents repeated debates and keeps teammates in different time zones aligned.',
          'It replaces talking completely.',
        ],
        best: 1,
        explanation: 'Written records create a single source of truth across schedules.',
      },
      {
        q: 'A user reports a confusing error message in your app. What should the improved message include?',
        options: [
          '"Error 500: NullPointerException at line 42."',
          'Plain explanation of what happened and the clearest next step the user can take.',
          '"Something went wrong."',
        ],
        best: 1,
        explanation: 'Actionable error copy reduces user frustration and support tickets.',
      },
      {
        q: 'During a standup meeting, how long should your update ideally take?',
        options: [
          '10 minutes detailing every line of code.',
          '60–90 seconds covering yesterday, today, and any blockers.',
          'Just saying "No updates" every day.',
        ],
        best: 1,
        explanation: 'Crisp standups respect everyone’s time and surface blockers fast.',
      },
      {
        q: 'If a client keeps adding scope mid-sprint during a call, how should you respond?',
        options: [
          'Silently say yes to everything and miss the release.',
          'Acknowledge the idea warmly, note it in the backlog, and clarify what would shift if added to this sprint.',
          'Hang up the call.',
        ],
        best: 1,
        explanation: 'Transparent scope trade-offs protect quality and trust.',
      },
      {
        q: 'What should you do right after an informational interview or mentor chat?',
        options: [
          'Never message them again.',
          'Send a brief thank-you note mentioning one takeaway you plan to apply.',
          'Immediately ask them to write your entire resume.',
        ],
        best: 1,
        explanation: 'Thoughtful follow-ups show gratitude and professionalism.',
      },
      {
        q: 'When explaining a complex API flow to a junior developer, what helps most?',
        options: [
          'Speaking as fast as possible using acronyms.',
          'Drawing a quick request-response sequence diagram and walking through one real example.',
          'Telling them to figure it out alone.',
        ],
        best: 1,
        explanation: 'Concrete examples and visual flows accelerate comprehension.',
      },
      {
        q: 'How should you react when receiving critical feedback on your work?',
        options: [
          'Immediately get defensive and blame requirements.',
          'Listen calmly, ask clarifying questions if needed, and thank them for helping improve the work.',
          'Ignore the feedback completely.',
        ],
        best: 1,
        explanation: 'Receptiveness to feedback is a hallmark of high-growth professionals.',
      },
      {
        q: 'Which greeting and tone works best in professional outreach emails?',
        options: [
          'All caps with multiple exclamation marks.',
          'Polite, direct, personalized to the recipient, and respectful of their time.',
          'Copy-pasted "Dear Sir/Madam" with wrong company name.',
        ],
        best: 1,
        explanation: 'Personalization and brevity significantly increase response rates.',
      },
      {
        q: 'You notice two teams building duplicate utilities unknowingly. What should you do?',
        options: [
          'Watch both teams duplicate work.',
          'Introduce the leads in a brief message suggesting a shared utility or quick sync.',
          'Rewrite both utilities secretly.',
        ],
        best: 1,
        explanation: 'Proactive cross-team communication saves engineering effort.',
      },
      {
        q: 'When using the STAR method in behavioral interviews, what does "R" stand for?',
        options: [
          'Randomness',
          'Result — the measurable outcome and what you learned.',
          'Requirements',
        ],
        best: 1,
        explanation: 'Quantified Results prove the impact of your Actions.',
      },
      {
        q: 'Why is summarizing agreed action items at the end of a meeting important?',
        options: [
          'It wastes the last 2 minutes.',
          'It ensures everyone leaves knowing who owns what and by when.',
          'It is only for managers.',
        ],
        best: 1,
        explanation: 'Explicit ownership prevents tasks from falling through the cracks.',
      },
      {
        q: 'When writing commit messages and PR descriptions, what communicates best to reviewers?',
        options: [
          '"fix stuff"',
          'Explaining what changed, why it was needed, and how it was tested.',
          'Leaving the description blank.',
        ],
        best: 1,
        explanation: 'Context-rich PRs speed up reviews and help future debugging.',
      },
      {
        q: 'If a customer is frustrated on a support escalation call, what is the first step?',
        options: [
          'Interrupt to prove they used the app wrong.',
          'Acknowledge their frustration empathetically, listen fully, then move to concrete resolution steps.',
          'Transfer them without explanation.',
        ],
        best: 1,
        explanation: 'Empathy de-escalates tension so problem solving can begin.',
      },
      {
        q: 'What is the risk of using "always" or "never" in workplace disagreements?',
        options: [
          'It sounds overly absolute and puts others on the defensive.',
          'It makes your argument stronger.',
          'It shortens emails nicely.',
        ],
        best: 0,
        explanation: 'Specific observations ("In the last two releases...") are constructive and accurate.',
      },
      {
        q: 'How do you handle technical jargon when writing a user-facing changelog?',
        options: [
          'Copy git commit hashes verbatim.',
          'Translate changes into benefits users notice (faster load, cleaner workflow, fixed export bug).',
          'Skip release notes altogether.',
        ],
        best: 1,
        explanation: 'User-centric changelogs communicate real value clearly.',
      },
      {
        q: 'When someone asks a question in a group meeting that you are unsure about, you should:',
        options: [
          'Guess a number confidently.',
          'Say "I want to verify the exact figure—I will check and follow up by 3 PM today."',
          'Change the subject.',
        ],
        best: 1,
        explanation: 'Committing to an accurate follow-up protects credibility.',
      },
      {
        q: 'What is the best channel for a sensitive 1-on-1 performance conversation?',
        options: [
          'The public #general Slack channel.',
          'A private 1-on-1 video or in-person conversation.',
          'A public PR comment.',
        ],
        best: 1,
        explanation: 'Praise in public, give sensitive developmental feedback in private.',
      },
      {
        q: 'Why should you avoid sending a standalone "Hi" and waiting for a reply in chat?',
        options: [
          'It forces an unnecessary round-trip; include your question in the first message.',
          'Greetings are rude.',
          'Slack blocks "Hi".',
        ],
        best: 0,
        explanation: 'Combining your greeting with your question respects async focus time.',
      },
      {
        q: 'In a technical interview, why is thinking out loud valuable?',
        options: [
          'It shows the interviewer your reasoning, trade-offs, and debugging process.',
          'It distracts from bugs.',
          'It is only required for managers.',
        ],
        best: 0,
        explanation: 'Verbalizing thought processes helps interviewers collaborate and evaluate fairly.',
      },
      {
        q: 'When reporting a blocker in standup, what helps resolve it fastest?',
        options: [
          'Saying "I am blocked" without naming what you need.',
          'Naming the exact dependency, who might help, and proposing a quick 10-minute sync after standup.',
          'Waiting 3 days silently.',
        ],
        best: 1,
        explanation: 'Specific blocker statements turn standups into fast unblocking sessions.',
      },
      {
        q: 'What should you check before hitting "Reply All" on a company-wide email?',
        options: [
          'Whether everyone on the thread truly needs your reply.',
          'Nothing—always Reply All.',
          'Add 10 more people.',
        ],
        best: 0,
        explanation: 'Targeted replies avoid inbox noise for dozens of teammates.',
      },
      {
        q: 'How can you make virtual presentations more engaging for listeners?',
        options: [
          'Read monotonously with camera off for 45 minutes.',
          'Pause at key sections to invite questions, vary pacing, and use clear visual slides.',
          'Put 200 words per slide.',
        ],
        best: 1,
        explanation: 'Interactive checkpoints keep remote audiences attentive.',
      },
    ],
  },
  {
    id: 'Presentation Skills',
    summary: 'Structuring compelling demos, slide decks, and technical storytelling.',
    guidelines: [
      'Open with the problem and user outcome, show the live solution early, then walk through architecture.',
      'Keep slides visual—aim for one core message and minimal bullet text per slide.',
      'Prepare crisp data points for likely Q&A questions before stepping on stage.',
    ],
    questions: [
      {
        q: 'During a 5-minute project demo, what is the strongest way to open?',
        options: [
          'List every npm package in package.json.',
          'State the core problem solved, who benefits, and show the key workflow in action.',
          'Read your GitHub README from top to bottom.',
        ],
        best: 1,
        explanation: 'Hooking the audience with the problem and live value grabs attention immediately.',
      },
      {
        q: 'How much text should ideally appear on a single presentation slide?',
        options: [
          'Full paragraphs so you can read directly off the screen.',
          'A crisp headline plus 3–4 short phrases or a clean visual diagram.',
          'Every line of source code from the controller.',
        ],
        best: 1,
        explanation: 'Slides support your spoken story; dense text forces audiences to read instead of listen.',
      },
      {
        q: 'Your live demo crashes right in front of an interview panel. What should you do?',
        options: [
          'Panic and apologize repeatedly for 3 minutes.',
          'Stay calm, briefly explain what was about to happen, and switch to your backup screenshots/video.',
          'End the presentation immediately.',
        ],
        best: 1,
        explanation: 'Having a backup plan and staying composed demonstrates real engineering maturity.',
      },
      {
        q: 'Why is rehearsing with a timer important before a capstone or pitch presentation?',
        options: [
          'To memorize every word robotically.',
          'To ensure key points fit comfortably within the time limit with room for Q&A.',
          'Only beginners need timers.',
        ],
        best: 1,
        explanation: 'Pacing ensures your strongest conclusion isn’t cut off by the clock.',
      },
      {
        q: 'When presenting technical architecture to business executives, what should you emphasize?',
        options: [
          'Low-level compiler flags.',
          'Reliability, cost impact, scalability, and how the design speeds up user delivery.',
          'Variable naming conventions.',
        ],
        best: 1,
        explanation: 'Connecting technical choices to business outcomes resonates with leadership.',
      },
      {
        q: 'What is the best way to handle a tough Q&A question whose answer you are unsure of?',
        options: [
          'Make up statistics on the spot.',
          'Acknowledge it as a great question, share what you know, and offer to follow up with exact details.',
          'Dismiss the question as irrelevant.',
        ],
        best: 1,
        explanation: 'Poise and honesty build far more credibility than guessing.',
      },
      {
        q: 'How should you use charts or metrics in a slide deck?',
        options: [
          'Include 8 tiny tables on one slide.',
          'Highlight the key takeaway in the chart title and emphasize the single most important number.',
          'Remove all axis labels.',
        ],
        best: 1,
        explanation: 'Action titles ("Latency dropped 42% after caching") help audiences grasp insights instantly.',
      },
      {
        q: 'Where should your eyes be focused during an in-person or video presentation?',
        options: [
          'Staring down at your notes or keyboard the entire time.',
          'Making steady eye contact across the room (or looking into the webcam lens on video calls).',
          'Looking at the ceiling.',
        ],
        best: 1,
        explanation: 'Eye contact builds warmth and authority with your audience.',
      },
      {
        q: 'What should you do 15 minutes before a virtual demo?',
        options: [
          'Update your OS and restart all packages.',
          'Close noisy notifications, test mic/screen share, and pre-open demo tabs.',
          'Start writing new untested features.',
        ],
        best: 1,
        explanation: 'Pre-flight checks eliminate avoidable technical hiccups.',
      },
      {
        q: 'How do vocal pauses improve a presentation?',
        options: [
          'They make you look forgetful.',
          'Brief pauses emphasize key points, eliminate filler words ("um/like"), and give listeners time to absorb.',
          'You should speak non-stop without breathing.',
        ],
        best: 1,
        explanation: 'Intentional pacing projects confidence and clarity.',
      },
      {
        q: 'When showing code on a slide during a tech talk, you should:',
        options: [
          'Paste 80 lines in 8pt font.',
          'Show 6–10 high-contrast lines highlighting only the key pattern.',
          'Scroll rapidly through an IDE for 5 minutes.',
        ],
        best: 1,
        explanation: 'Focused snippets keep the audience following your core idea.',
      },
      {
        q: 'What is the Rule of Three in presentations?',
        options: [
          'Never have more than 3 slides.',
          'Grouping ideas into 3 memorable pillars makes them far easier for audiences to retain.',
          'Speak 3 times faster.',
        ],
        best: 1,
        explanation: 'Human memory retains three-part structures naturally.',
      },
      {
        q: 'How should you transition between co-presenters in a team demo?',
        options: [
          'Stop awkwardly and ask "Who is next?"',
          'Hand off cleanly by name and introduce the exact part they will demonstrate.',
          'Interrupt each other mid-sentence.',
        ],
        best: 1,
        explanation: 'Smooth handoffs show team preparation and professionalism.',
      },
      {
        q: 'What makes a presentation conclusion memorable?',
        options: [
          'Saying "Uh, yeah, that’s it, thanks."',
          'Recapping the core takeaway, measurable impact, and clear next step or Q&A invitation.',
          'Running out of time mid-slide.',
        ],
        best: 1,
        explanation: 'A strong closing anchors your main message in listeners’ minds.',
      },
      {
        q: 'When someone asks an adversarial question during Q&A, how should you respond?',
        options: [
          'Argue defensively.',
          'Stay calm, validate their concern objectively, and explain the trade-offs considered.',
          'Ignore them.',
        ],
        best: 1,
        explanation: 'Composure under challenge signals senior-level confidence.',
      },
      {
        q: 'Why is dark-on-light or high-contrast typography critical for projector slides?',
        options: [
          'Bright rooms wash out low-contrast pastel text.',
          'Contrast only matters on phones.',
          'Tiny grey text looks mysterious.',
        ],
        best: 0,
        explanation: 'High contrast guarantees readability from the back of the room.',
      },
      {
        q: 'What is the best way to explain an unfamiliar system diagram?',
        options: [
          'Show all 40 microservices at once.',
          'Walk through one user journey step-by-step from left to right.',
          'Skip explaining the arrows.',
        ],
        best: 1,
        explanation: 'Tracing a single request makes complex architectures intuitive.',
      },
      {
        q: 'If you notice the audience looking confused halfway through your talk, what should you do?',
        options: [
          'Speed up to finish faster.',
          'Pause, ask if any point needs clarification, and give a concrete example.',
          'Keep reading slides without looking up.',
        ],
        best: 1,
        explanation: 'Reading the room lets you realign before losing everyone.',
      },
      {
        q: 'What is a great way to open a presentation to non-engineers?',
        options: [
          'A relatable real-world story or user pain point they immediately recognize.',
          'Benchmark specs in milliseconds.',
          'Database schema diagrams.',
        ],
        best: 0,
        explanation: 'Stories create emotional and practical context before technical depth.',
      },
      {
        q: 'Should you read word-for-word from speaker notes?',
        options: [
          'Yes, always read every word.',
          'No—use brief bullet prompts so your delivery sounds natural and conversational.',
          'Speak completely without any preparation.',
        ],
        best: 1,
        explanation: 'Prompt cards keep you structured while preserving authentic energy.',
      },
      {
        q: 'When using animations on slides, what is the golden rule?',
        options: [
          'Use spinning transitions on every bullet.',
          'Use subtle reveals only when stepping through sequential concepts.',
          'Bounce every image.',
        ],
        best: 1,
        explanation: 'Purposeful transitions aid comprehension; flashy effects distract.',
      },
      {
        q: 'How should you manage time if Q&A runs longer than expected?',
        options: [
          'Let one question consume 15 minutes.',
          'Give a concise 30-second answer and offer to continue deep-dives offline afterward.',
          'Cut off questioners rudely.',
        ],
        best: 1,
        explanation: 'Respecting the schedule while offering offline follow-up satisfies everyone.',
      },
      {
        q: 'What is the benefit of repeating an audience member’s question before answering in a large room?',
        options: [
          'To stall for time.',
          'It ensures everyone heard the question and gives you a moment to structure your answer.',
          'To embarrass the questioner.',
        ],
        best: 1,
        explanation: 'Repeating questions keeps the entire audience included.',
      },
      {
        q: 'Before presenting a project you built in a team, what must you ensure?',
        options: [
          'Take solo credit for every part.',
          'Accurately state your specific contributions while acknowledging teammates.',
          'Only mention bugs others wrote.',
        ],
        best: 1,
        explanation: 'Honest attribution earns deep respect from interviewers and peers.',
      },
      {
        q: 'What font size is generally minimum for body text on presentation slides?',
        options: ['10pt', '20–24pt or larger for effortless legibility', '8pt'],
        best: 1,
        explanation: 'Larger typography forces conciseness and stays readable everywhere.',
      },
      {
        q: 'How can you calm nerves right before speaking?',
        options: [
          'Drink 4 espressos.',
          'Take slow deep breaths, stand/sit tall, and focus on helping the audience learn.',
          'Skip your intro completely.',
        ],
        best: 1,
        explanation: 'Shifting focus from self-judgment to audience value reduces stage anxiety.',
      },
      {
        q: 'What should a "Results / Impact" slide highlight?',
        options: [
          'Only lines of code written.',
          'Before-vs-after metrics, user outcomes, and real-world validation.',
          'A list of rejected designs.',
        ],
        best: 1,
        explanation: 'Measurable outcomes demonstrate tangible value.',
      },
      {
        q: 'In a technical portfolio demo, why is showing an edge case or error handling impressive?',
        options: [
          'It shows production thinking beyond just the happy path.',
          'It proves the app is broken.',
          'It wastes demo time.',
        ],
        best: 0,
        explanation: 'Thoughtful validation and recovery differentiate polished builders.',
      },
      {
        q: 'When sharing your screen in a remote demo, what zoom level should your browser or IDE be at?',
        options: [
          '50% zoom so everything fits.',
          'Zoomed in (125%–150%) so viewers on laptops can read comfortably.',
          'Default tiny font.',
        ],
        best: 1,
        explanation: 'Zooming in prevents audience eye strain on shared screens.',
      },
      {
        q: 'What makes a slide deck visually cohesive?',
        options: [
          'Using 6 different fonts and neon colors on every slide.',
          'Consistent typography, 1–2 primary accent colors, and generous whitespace.',
          'Covering every blank pixel with clip art.',
        ],
        best: 1,
        explanation: 'Whitespace and consistency create executive polish.',
      },
      {
        q: 'During a hackathon pitch with a strict 3-minute limit, what is priority #1?',
        options: [
          'Explaining your login form validation.',
          'Problem, live working demo of the core magic, and clear impact.',
          'Team bios for 90 seconds.',
        ],
        best: 1,
        explanation: 'Judges remember the working core value most.',
      },
      {
        q: 'How should you handle a question about a feature you did NOT build yet?',
        options: [
          'Claim it works already.',
          'State honestly it is on the roadmap and explain how your architecture supports adding it.',
          'Change the topic.',
        ],
        best: 1,
        explanation: 'Clear vision plus honesty builds confidence.',
      },
      {
        q: 'Why is recording a quick 2-minute practice run helpful?',
        options: [
          'You immediately spot filler words, rushed sections, and unclear slides.',
          'It is only for YouTubers.',
          'It replaces live practice.',
        ],
        best: 0,
        explanation: 'Self-review catches habits you don’t notice while speaking.',
      },
      {
        q: 'What is the ideal structure of a technical case-study talk?',
        options: [
          'Context → Challenge → Design Choices & Trade-offs → Measurable Result.',
          'Random screenshots in reverse order.',
          'Reading documentation aloud.',
        ],
        best: 0,
        explanation: 'Narrative progression makes engineering decisions compelling.',
      },
      {
        q: 'If a projector cuts out briefly during your talk, you should:',
        options: [
          'Stop speaking completely in silence.',
          'Continue explaining the core concept verbally while troubleshooting calmly.',
          'Blame the venue.',
        ],
        best: 1,
        explanation: 'Commanding the room without slides shows true mastery.',
      },
      {
        q: 'When citing statistics in a presentation, you should:',
        options: [
          'Round numbers wildly without sources.',
          'Use accurate figures and briefly mention the source or context.',
          'List 30 raw decimal figures.',
        ],
        best: 1,
        explanation: 'Grounded numbers reinforce authority.',
      },
      {
        q: 'What should you put on your final Q&A slide?',
        options: [
          'A blank black screen.',
          'Key takeaway summary, your name/contact or portfolio link, and "Questions?"',
          'A tiny "The End" graphic.',
        ],
        best: 1,
        explanation: 'Keeping your takeaway visible anchors Q&A discussions.',
      },
      {
        q: 'How does body posture affect vocal delivery?',
        options: [
          'Slouching improves breathing.',
          'Upright, relaxed posture supports clearer projection and confident energy.',
          'Posture has zero effect.',
        ],
        best: 1,
        explanation: 'Open posture improves breath control and presence.',
      },
      {
        q: 'When demonstrating an API or backend tool, how do you make it visual?',
        options: [
          'Show only raw terminal text.',
          'Show a clean request/response flow, UI result, or visual latency chart alongside it.',
          'Read JSON brackets aloud.',
        ],
        best: 1,
        explanation: 'Visualizing backend impact makes it tangible for every viewer.',
      },
      {
        q: 'What is the biggest mistake presenters make with time management?',
        options: [
          'Spending 60% of the time on background/intro and rushing the core solution.',
          'Checking the clock halfway through.',
          'Leaving 2 minutes for questions.',
        ],
        best: 0,
        explanation: 'Keep intros tight so your core work gets full attention.',
      },
    ],
  },
  {
    id: 'Group Discussion',
    summary: 'Contributing constructively, listening actively, and facilitating campus & hiring GDs.',
    guidelines: [
      'Speak early with a structured 2–3 point framework rather than interrupting others.',
      'Build on teammates’ valid points before introducing a fresh perspective.',
      'Invite quieter participants in to demonstrate inclusive leadership.',
    ],
    questions: [
      {
        q: 'Two participants are talking over each other loudly in a group discussion. What is the strongest move?',
        options: [
          'Shout louder than both.',
          'Politely bridge both views, summarize the shared objective, and invite structured turns.',
          'Stay silent for the entire GD.',
        ],
        best: 1,
        explanation: 'Facilitating calm order demonstrates mature leadership without aggression.',
      },
      {
        q: 'When opening a Group Discussion on a broad topic like "AI in Education", what works best?',
        options: [
          'Immediately taking an extreme stance without defining scope.',
          'Briefly defining the topic and proposing 2–3 structured angles (access, personalization, ethics) to explore.',
          'Reading memorized statistics for 4 minutes straight.',
        ],
        best: 1,
        explanation: 'Setting a clean framework helps the entire group have a productive discussion.',
      },
      {
        q: 'A shy team member tries to speak twice but keeps getting cut off. What should you do?',
        options: [
          'Ignore them so you get more speaking time.',
          'Pause and say, "I think Priya wanted to add a point—let’s hear her perspective."',
          'Talk over them yourself.',
        ],
        best: 1,
        explanation: 'Evaluators reward inclusive facilitation far higher than monopolizing air time.',
      },
      {
        q: 'You strongly disagree with another speaker’s opinion in a GD. How should you respond?',
        options: [
          '"You are completely wrong and don’t understand this."',
          '"I see your point on cost; looking at it from a scalability angle, another factor is..."',
          'Roll your eyes visibly.',
        ],
        best: 1,
        explanation: 'Respectful counter-framing keeps the discussion analytical and professional.',
      },
      {
        q: 'What is the ideal duration for each of your speaking turns in a 15-minute GD?',
        options: [
          '5 continuous minutes.',
          '30–45 seconds per turn, contributing 3–4 crisp, high-value interventions.',
          'One 3-word sentence.',
        ],
        best: 1,
        explanation: 'Balanced, concise turns show listening ability and respect for group dynamics.',
      },
      {
        q: 'The group starts drifting completely off-topic halfway through the GD. What should you do?',
        options: [
          'Follow the tangent.',
          'Gently summarize what’s been covered and steer back to the core prompt.',
          'Check out mentally.',
        ],
        best: 1,
        explanation: 'Bringing a drifting discussion back on track is a top leadership indicator.',
      },
      {
        q: 'Why is jotting quick notes while others speak valuable during a GD?',
        options: [
          'To avoid eye contact.',
          'It helps you reference teammates’ points accurately and build a strong summary.',
          'To draw doodles.',
        ],
        best: 1,
        explanation: 'Referencing peers by name and point proves active listening.',
      },
      {
        q: 'If you do not know much about the GD topic initially, what is the smartest strategy?',
        options: [
          'Speak first with made-up facts.',
          'Listen closely for the first 2 minutes, absorb facts shared, and synthesize practical angles.',
          'Say nothing at all.',
        ],
        best: 1,
        explanation: 'Synthesizing and adding real-world examples after listening adds genuine value.',
      },
      {
        q: 'What makes a strong GD conclusion when asked to summarize?',
        options: [
          'Only repeating your own opinion.',
          'Objectively capturing the key viewpoints discussed, areas of consensus, and balanced takeaway.',
          'Introducing a brand new controversial argument.',
        ],
        best: 1,
        explanation: 'An unbiased summary proves fairness, attentiveness, and executive clarity.',
      },
      {
        q: 'Which body language signal hurts your impression in a Group Discussion?',
        options: [
          'Leaning slightly forward and nodding when peers make good points.',
          'Pointing fingers aggressively or crossing arms while glaring.',
          'Making eye contact with the whole group rather than just the evaluator.',
        ],
        best: 1,
        explanation: 'Aggressive gestures signal poor teamwork under pressure.',
      },
      {
        q: 'Should you address the moderator/evaluator directly during a Group Discussion?',
        options: [
          'Yes, stare only at the evaluator.',
          'No—address the group naturally as a real team discussion.',
          'Ask the evaluator if your answer is right.',
        ],
        best: 1,
        explanation: 'GDs evaluate peer collaboration, not a solo speech to the judge.',
      },
      {
        q: 'How can you enter a fast-moving discussion politely without interrupting rudely?',
        options: [
          'Wait for a natural half-second pause, lean in slightly, and bridge from the last speaker’s point.',
          'Bang the table.',
          'Wait 14 minutes until the end.',
        ],
        best: 0,
        explanation: 'Bridging from the previous speaker creates a smooth entry.',
      },
      {
        q: 'What type of examples strengthen arguments most in a GD?',
        options: [
          'Vague rumors.',
          'Concrete industry cases, user impact, or clear logical cause-and-effect.',
          'Personal insults.',
        ],
        best: 1,
        explanation: 'Grounded examples elevate the quality of the whole group’s debate.',
      },
      {
        q: 'In a case-based GD where a team must rank 5 priorities, what should happen first?',
        options: [
          'Everyone argues about item #5 randomly.',
          'Propose clear evaluation criteria (impact, cost, urgency) so ranking is objective.',
          'Vote blindly in 10 seconds.',
        ],
        best: 1,
        explanation: 'Establishing criteria aligns the group around logic instead of volume.',
      },
      {
        q: 'If another candidate uses your exact point right before your turn, what should you do?',
        options: [
          'Say "Hey, you stole my point!"',
          'Acknowledge agreement briefly and expand on the next implication or real-world example.',
          'Repeat the exact same sentence anyway.',
        ],
        best: 1,
        explanation: 'Building deeper on an idea keeps the conversation moving forward.',
      },
      {
        q: 'What does "quality over quantity" mean in Group Discussions?',
        options: [
          'Speaking 15 times with filler adds more value than 3 sharp points.',
          '3–4 thoughtful, well-reasoned contributions beat constant interrupting.',
          'Never speaking is best.',
        ],
        best: 1,
        explanation: 'Evaluators score clarity, insight, and teamwork—not word count.',
      },
      {
        q: 'How should you handle an abstract GD topic like "Blue is better than Red"?',
        options: [
          'Say the topic makes no sense.',
          'Interpret it creatively through domains—psychology, branding, technology, or safety.',
          'Argue literally about paint prices.',
        ],
        best: 1,
        explanation: 'Abstract topics test lateral thinking and structured creativity.',
      },
      {
        q: 'When someone quotes a shaky statistic, how should you respond?',
        options: [
          'Call them a liar.',
          'Focus on the underlying principle or ask gently what context that figure applies to.',
          'Make up a bigger number.',
        ],
        best: 1,
        explanation: 'Focusing on logic maintains grace and avoids pointless factual bickering.',
      },
      {
        q: 'Why should you keep track of time during a GD?',
        options: [
          'So the group reaches a balanced wrap-up instead of ending abruptly mid-sentence.',
          'To look impatient at your watch.',
          'To cut everyone else off.',
        ],
        best: 0,
        explanation: 'Guiding the group to a crisp finish shows time awareness.',
      },
      {
        q: 'What makes a balanced stance on controversial policy topics?',
        options: [
          'Ignoring all downsides of your view.',
          'Weighing both opportunities and practical risks with realistic safeguards.',
          'Flip-flopping every 10 seconds.',
        ],
        best: 1,
        explanation: 'Nuanced thinking shows maturity and analytical depth.',
      },
      {
        q: 'Which opening phrase demonstrates good collaborative etiquette?',
        options: [
          '"Forget what he said, listen to me..."',
          '"Building on Alex’s point about efficiency, another perspective to consider is..."',
          '"Obviously everyone agrees with me."',
        ],
        best: 1,
        explanation: 'Linking your view to a peer’s point fosters cohesive dialogue.',
      },
      {
        q: 'During an online video GD, what helps prevent awkward interruptions?',
        options: [
          'Using the raise-hand signal or subtle nod while keeping mic clean.',
          'Keeping background TV loud.',
          'Talking nonstop.',
        ],
        best: 0,
        explanation: 'Visual cues make remote group turn-taking smooth.',
      },
      {
        q: 'If the group reaches a deadlock between two options, how can you help?',
        options: [
          'Pick a side stubbornly.',
          'Suggest a hybrid approach or phased pilot combining the best of both.',
          'Give up.',
        ],
        best: 1,
        explanation: 'Constructive synthesis breaks deadlocks effectively.',
      },
      {
        q: 'Why do recruiters include Group Discussions in campus and fresher hiring?',
        options: [
          'To see who yells loudest.',
          'To observe communication clarity, teamwork, composure, and structured thinking.',
          'To test typing speed.',
        ],
        best: 1,
        explanation: 'GDs simulate real collaborative decision-making under mild pressure.',
      },
      {
        q: 'What is the downside of dominating 70% of the GD speaking time?',
        options: [
          'None—you win automatically.',
          'Evaluators flag poor listening and lack of team awareness.',
          'Others will thank you.',
        ],
        best: 1,
        explanation: 'Collaboration requires leaving space for peers.',
      },
      {
        q: 'If a participant looks nervous and speaks softly, how should the group react?',
        options: [
          'Laugh or talk over them.',
          'Listen attentively and nod encouragingly.',
          'Ignore them.',
        ],
        best: 1,
        explanation: 'Supportive listening reflects strong emotional intelligence.',
      },
      {
        q: 'What is PESTEL analysis useful for in a GD?',
        options: [
          'Debugging CSS.',
          'Structuring socio-economic topics across Political, Economic, Social, Tech, Environmental, Legal angles.',
          'Memorizing passwords.',
        ],
        best: 1,
        explanation: 'PESTEL gives instant multi-angle depth on broad topics.',
      },
      {
        q: 'When giving your second or third point in a GD, you should aim to:',
        options: [
          'Repeat your first point in different words.',
          'Bring a fresh angle (cost, user impact, ethics, or implementation feasibility).',
          'Critique the topic itself.',
        ],
        best: 1,
        explanation: 'Every turn should advance the conversation.',
      },
      {
        q: 'How should you sit during an in-person GD?',
        options: [
          'Slumped far back with legs stretched out.',
          'Upright, attentive, hands relaxed on the table or lap.',
          'Spinning in the chair.',
        ],
        best: 1,
        explanation: 'Composed posture conveys readiness and engagement.',
      },
      {
        q: 'What should you avoid saying when concluding a GD?',
        options: [
          '"In summary, we aligned on three core pillars..."',
          '"Since nobody listened to me, my conclusion is..."',
          '"To wrap up our key takeaways..."',
        ],
        best: 1,
        explanation: 'A bitter tone undoes earlier positive contributions.',
      },
      {
        q: 'When two teammates agree on a bad premise, how do you challenge it politely?',
        options: [
          'Ask a probing question: "What happens to user privacy if we go that route?"',
          'Say "That’s absurd."',
          'Go along quietly.',
        ],
        best: 0,
        explanation: 'Socratic questions invite the group to spot flaws themselves.',
      },
      {
        q: 'Why is eye contact with quieter members important when you speak?',
        options: [
          'It invites them into the conversation psychologically.',
          'It intimidates them.',
          'It is unnecessary.',
        ],
        best: 0,
        explanation: 'Inclusive eye contact draws the whole circle together.',
      },
      {
        q: 'How does preparing current-affairs and tech trends help in GDs?',
        options: [
          'It supplies credible examples instead of generic opinions.',
          'It lets you show off irrelevant trivia.',
          'It doesn’t help.',
        ],
        best: 0,
        explanation: 'Real-world awareness anchors arguments in reality.',
      },
      {
        q: 'If time is nearly up and no one has summarized yet, what should you do?',
        options: [
          'Start a brand new debate.',
          'Ask the group: "Since we have one minute left, may I summarize our key points?"',
          'Stay quiet.',
        ],
        best: 1,
        explanation: 'Asking permission to summarize shows poise and closure.',
      },
      {
        q: 'What is the right attitude if your viewpoint is outvoted by the group consensus?',
        options: [
          'Sulk for the rest of the round.',
          'Accept the consensus gracefully while noting any key risk to watch out for.',
          'Refuse to sign off.',
        ],
        best: 1,
        explanation: 'Disagree-and-commit is prized in real engineering teams.',
      },
      {
        q: 'How do you handle technical jargon in a mixed-background GD?',
        options: [
          'Use complex acronyms without explaining them.',
          'Explain concepts in simple terms everyone can engage with.',
          'Only talk to other CS majors.',
        ],
        best: 1,
        explanation: 'Accessible language keeps the entire group participating.',
      },
      {
        q: 'Which metric do GD evaluators weigh heavily?',
        options: [
          'Volume in decibels.',
          'Clarity of thought, active listening, coherence, and group synergy.',
          'Number of interruptions.',
        ],
        best: 1,
        explanation: 'Collaboration and clarity always outscore aggression.',
      },
      {
        q: 'Before a GD starts, what should you do during the 2-minute prep window?',
        options: [
          'Write a full 500-word essay.',
          'Jot 3–4 bullet themes and 1–2 concrete examples.',
          'Stare at the ceiling.',
        ],
        best: 1,
        explanation: 'Bullet themes keep you flexible as the discussion evolves.',
      },
      {
        q: 'What is a constructive way to pivot from theory to action in a GD?',
        options: [
          '"All this theory is useless."',
          '"To make this practical, what would implementation look like for a small team?"',
          '"Let’s change topics."',
        ],
        best: 1,
        explanation: 'Grounding ideas in execution shows practical judgment.',
      },
      {
        q: 'Why is smiling/calm facial expression helpful even when debating?',
        options: [
          'It keeps the atmosphere respectful rather than hostile.',
          'It shows you aren’t serious.',
          'It is distracting.',
        ],
        best: 0,
        explanation: 'Warm composure makes people receptive to your ideas.',
      },
    ],
  },
  {
    id: 'Leadership & Teamwork',
    summary: 'Ownership, mentoring peers, accountability, and cross-functional collaboration.',
    guidelines: [
      'Share credit generously with teammates and own mistakes transparently.',
      'Break ambiguous goals into clear milestones with realistic owners.',
      'Unblock struggling teammates early through pairing and knowledge sharing.',
    ],
    questions: [
      {
        q: 'A junior teammate is stuck on an authentication bug right before a sprint deadline. What do you do?',
        options: [
          'Reassign the task silently without telling them.',
          'Pair-debug for 20 minutes to unblock them and explain the root cause so they grow.',
          'Tell them to read all docs overnight.',
        ],
        best: 1,
        explanation: 'Coaching through a blocker solves the deadline AND levels up the teammate.',
      },
      {
        q: 'A feature you shipped causes a minor production bug. How should you respond?',
        options: [
          'Quietly hope nobody notices or blame QA.',
          'Own it openly, deploy or roll back the fix fast, and share what safeguard prevents recurrence.',
          'Delete the error logs.',
        ],
        best: 1,
        explanation: 'Accountability and blameless post-mortems build deep team trust.',
      },
      {
        q: 'Your team wins praise from leadership for a project you led. What do you do?',
        options: [
          'Highlight only your own commits.',
          'Publicly call out each teammate’s specific contributions alongside the shared win.',
          'Say it was effortless.',
        ],
        best: 1,
        explanation: 'True leaders amplify credit across the team.',
      },
      {
        q: 'How do you onboard a new intern or team member effectively?',
        options: [
          'Drop them into the codebase with zero guidance.',
          'Walk through setup docs, assign a well-scoped starter task, and schedule quick check-ins.',
          'Give them only coffee runs.',
        ],
        best: 1,
        explanation: 'Early wins build confidence and accelerate ramp-up.',
      },
      {
        q: 'Two teammates disagree strongly on a technical design and progress stalls. As a peer leader, you:',
        options: [
          'Pick whichever friend you like more.',
          'Facilitate a focused 20-minute comparison of both designs against latency, effort, and maintainability.',
          'Wait weeks for them to sort it out.',
        ],
        best: 1,
        explanation: 'Objective criteria resolve stalls without politics.',
      },
      {
        q: 'Why is psychological safety important in high-performing engineering teams?',
        options: [
          'It lowers standards.',
          'Teammates feel safe asking questions, admitting mistakes early, and proposing bold ideas.',
          'It eliminates deadlines.',
        ],
        best: 1,
        explanation: 'Teams with high psychological safety catch bugs earlier and innovate faster.',
      },
      {
        q: 'You notice a teammate consistently working late and looking burned out. What is a caring move?',
        options: [
          'Assign them more urgent tickets.',
          'Check in privately, offer to help rebalance workload, or flag capacity with the lead.',
          'Ignore it.',
        ],
        best: 1,
        explanation: 'Looking out for teammate sustainability protects people and delivery.',
      },
      {
        q: 'When delegating a task to a teammate, what should you always clarify?',
        options: [
          'Every single line of code they must type.',
          'The desired outcome, constraints, deadline, and where to ask if blocked.',
          'Just "Handle this" with no context.',
        ],
        best: 1,
        explanation: 'Clear outcomes plus autonomy empower ownership.',
      },
      {
        q: 'How should you lead a group college or hackathon project when nobody takes initiative?',
        options: [
          'Do the entire project alone at 3 AM.',
          'Call a 15-minute kickoff to agree on scope, split modules fairly, and set daily check-ins.',
          'Wait until submission day.',
        ],
        best: 1,
        explanation: 'Early alignment prevents last-minute panic and uneven effort.',
      },
      {
        q: 'What does "disagree and commit" mean in teamwork?',
        options: [
          'Never voice your opinion.',
          'Share your honest concerns during debate, then fully support the team’s final decision.',
          'Sabotage decisions you didn’t pick.',
        ],
        best: 1,
        explanation: 'Healthy debate followed by unified execution keeps teams moving fast.',
      },
      {
        q: 'A teammate delivers work that misses key acceptance criteria. How do you address it?',
        options: [
          'Criticize them publicly in chat.',
          'Review the acceptance checklist privately together and align on the remaining gaps.',
          'Rewrite everything yourself without telling them.',
        ],
        best: 1,
        explanation: 'Private, criteria-based feedback preserves dignity and builds clarity.',
      },
      {
        q: 'Why should leaders actively seek feedback from junior teammates too?',
        options: [
          'Fresh eyes often spot confusing docs, brittle workflows, and blind spots.',
          'Only senior engineers have valid ideas.',
          'It is just a formality.',
        ],
        best: 0,
        explanation: 'Great ideas can come from any level of experience.',
      },
      {
        q: 'You finish your sprint tasks early while another teammate is overloaded. Best action?',
        options: [
          'Relax and ignore the sprint board.',
          'Offer to pick up one of their remaining tasks or help write tests.',
          'Start refactoring unrelated files.',
        ],
        best: 1,
        explanation: 'Team goals matter more than individual ticket counts.',
      },
      {
        q: 'What distinguishes a great mentor from a micromanager?',
        options: [
          'A mentor asks guiding questions and shares context; a micromanager dictates every keystroke.',
          'A mentor never reviews code.',
          'A micromanager gives no deadlines.',
        ],
        best: 0,
        explanation: 'Guided autonomy builds lasting problem-solving ability.',
      },
      {
        q: 'When collaborating with designers or QA engineers, what mindset works best?',
        options: [
          '"Throw code over the wall and let QA find bugs."',
          'Partner early on edge cases, usability, and testability from day one.',
          'Treat design feedback as annoying.',
        ],
        best: 1,
        explanation: 'Early cross-functional collaboration prevents costly late rework.',
      },
      {
        q: 'How do you handle a teammate who frequently arrives late to group syncs?',
        options: [
          'Mock them in front of everyone.',
          'Have a polite private chat to understand any scheduling conflict and agree on punctuality.',
          'Cancel all meetings forever.',
        ],
        best: 1,
        explanation: 'Respectful 1-on-1 check-ins solve root causes cleanly.',
      },
      {
        q: 'In an interview, you are asked about a time a team project failed. What should you emphasize?',
        options: [
          'How terrible your teammates were.',
          'What happened objectively, your role, and what concrete process change you applied afterward.',
          'Claim you have never had a setback.',
        ],
        best: 1,
        explanation: 'Self-reflection and growth mindset impress interviewers.',
      },
      {
        q: 'Why are shared coding standards and linters helpful for teamwork?',
        options: [
          'They eliminate trivial style debates in code reviews so teams focus on logic.',
          'They slow down builds needlessly.',
          'They replace unit tests.',
        ],
        best: 0,
        explanation: 'Automated consistency keeps collaboration friction-free.',
      },
      {
        q: 'What is the best way to run a sprint retrospective?',
        options: [
          'Blame individuals for missed estimates.',
          'Review what went well, what slowed us down, and pick 1–2 concrete experiments to try next sprint.',
          'Skip retros altogether.',
        ],
        best: 1,
        explanation: 'Action-oriented retros create continuous improvement.',
      },
      {
        q: 'When making a decision that affects another team’s API, you should:',
        options: [
          'Deploy breaking changes silently.',
          'Notify and coordinate with them before changing contracts, providing versioning or deprecation windows.',
          'Assume they will notice later.',
        ],
        best: 1,
        explanation: 'Respecting downstream consumers prevents cross-team outages.',
      },
      {
        q: 'What shows initiative without overstepping boundaries?',
        options: [
          'Rewriting the production database overnight unannounced.',
          'Noticing a recurring pain point, drafting a short proposal, and sharing it for team input.',
          'Waiting passively to be told every step.',
        ],
        best: 1,
        explanation: 'Proposing well-thought solutions invites alignment.',
      },
      {
        q: 'How do you keep a remote team feeling connected?',
        options: [
          'Zero casual interaction.',
          'Celebrate wins together, share clear updates, and keep cameras/check-ins warm and human.',
          'Schedule 6 hours of daily calls.',
        ],
        best: 1,
        explanation: 'Light, intentional connection builds remote camaraderie.',
      },
      {
        q: 'What should you do when you realize a task requires skills you don’t yet have?',
        options: [
          'Hide it until the deadline.',
          'Be transparent early, ask a teammate for a 15-minute orientation, and ramp up intentionally.',
          'Drop the task.',
        ],
        best: 1,
        explanation: 'Early transparency turns skill gaps into learning moments.',
      },
      {
        q: 'Why is empathy essential for technical leadership?',
        options: [
          'It helps you understand teammates’ constraints, motivations, and user pain points.',
          'It means avoiding hard decisions.',
          'It is unrelated to engineering.',
        ],
        best: 0,
        explanation: 'Empathy drives better products and stronger teams.',
      },
      {
        q: 'If a teammate’s idea gets chosen over yours, how do you build trust?',
        options: [
          'Say "I told you so" at the first tiny bug.',
          'Commit genuinely to helping make the chosen approach succeed.',
          'Refuse to review their PRs.',
        ],
        best: 1,
        explanation: 'Putting team success above ego defines reliable collaborators.',
      },
      {
        q: 'What makes knowledge-sharing sessions (like Lunch & Learns) effective?',
        options: [
          'Long slides with no practical takeaway.',
          'Short 15-minute demos of a real problem solved or tool learned, plus open Q&A.',
          'Mandatory 2-hour lectures.',
        ],
        best: 1,
        explanation: 'Bite-sized peer learning keeps teams sharp.',
      },
      {
        q: 'When leading a cross-functional project, what prevents misunderstandings?',
        options: [
          'Assuming engineering and marketing define "launch ready" identically.',
          'Writing a shared launch checklist with explicit sign-offs across teams.',
          'Communicating only at the end.',
        ],
        best: 1,
        explanation: 'Shared checklists align expectations across disciplines.',
      },
      {
        q: 'How do you recognize a quiet high-performer on your team?',
        options: [
          'Ignore them because they don’t brag.',
          'Highlight their impactful behind-the-scenes fixes and invite them to demo their work.',
          'Assume they want zero visibility.',
        ],
        best: 1,
        explanation: 'Spotlighting quiet contributors creates fair, motivated cultures.',
      },
      {
        q: 'What is the risk of hero culture (one person saving every release at 2 AM)?',
        options: [
          'It creates single points of failure and burnout instead of resilient systems.',
          'It is the ideal way to scale.',
          'It improves work-life balance.',
        ],
        best: 0,
        explanation: 'Sustainable teams build shared ownership and reliable automation.',
      },
      {
        q: 'When two teammates are in a tense disagreement, what role can a peer play?',
        options: [
          'Gossip to others about it.',
          'Encourage them to talk directly with focus on shared goals, or help mediate neutrally.',
          'Take screenshots for drama.',
        ],
        best: 1,
        explanation: 'Direct, respectful resolution keeps team culture healthy.',
      },
      {
        q: 'How can you make code pairing sessions productive rather than exhausting?',
        options: [
          'One person types silently for 3 hours.',
          'Swap driver/navigator roles every 20–30 minutes and agree on a clear session goal.',
          'Argue over editor themes.',
        ],
        best: 1,
        explanation: 'Structured role-swapping keeps both engineers engaged.',
      },
      {
        q: 'When joining an established team, what should you do in your first 2 weeks?',
        options: [
          'Tell everyone their entire codebase is wrong on day 1.',
          'Ask curious questions to understand historical context before proposing improvements.',
          'Avoid talking to anyone.',
        ],
        best: 1,
        explanation: 'Understanding why things exist earns credibility for future changes.',
      },
      {
        q: 'What is servant leadership?',
        options: [
          'Ordering teammates around without helping.',
          'Focusing on removing blockers, empowering teammates, and enabling others to do their best work.',
          'Doing everyone’s chores.',
        ],
        best: 1,
        explanation: 'Enabling others multiplies the whole team’s output.',
      },
      {
        q: 'How should you handle credit when you reused a teammate’s library or template?',
        options: [
          'Remove their name.',
          'Give explicit shout-out in your PR/demo.',
          'Pretend you wrote it from scratch.',
        ],
        best: 1,
        explanation: 'Generous attribution encourages internal reuse.',
      },
      {
        q: 'Why is celebrating small milestones helpful on long 6-month projects?',
        options: [
          'It maintains morale and reinforces steady momentum.',
          'It makes teams lazy.',
          'It wastes too much energy.',
        ],
        best: 0,
        explanation: 'Recognizing progress prevents marathon fatigue.',
      },
      {
        q: 'If a teammate asks a "basic" question you’ve answered before, you should:',
        options: [
          'Sigh loudly and say "Google it."',
          'Answer kindly and update the team FAQ/README so others can find it easily too.',
          'Ignore the message.',
        ],
        best: 1,
        explanation: 'Kindness plus documentation scales knowledge.',
      },
      {
        q: 'What builds trust fastest between a developer and a manager?',
        options: [
          'Saying "almost done" for 3 weeks straight.',
          'Consistent follow-through, honest risk flagging, and steady quality.',
          'Only messaging when asking for favors.',
        ],
        best: 1,
        explanation: 'Predictability and honesty are the bedrock of trust.',
      },
      {
        q: 'How do you keep a project moving when a key decision-maker is away?',
        options: [
          'Stop all work completely.',
          'Work on unblocked parallel tasks or prepare a concise 2-option recommendation for their return.',
          'Guess and deploy irreversible changes.',
        ],
        best: 1,
        explanation: 'Proactive preparation eliminates idle waiting.',
      },
      {
        q: 'When giving peer recognition, what makes it meaningful?',
        options: [
          '"Good job."',
          'Naming the specific action and the positive impact it had on the team or user.',
          'Generic automated emojis only.',
        ],
        best: 1,
        explanation: 'Specific praise reinforces exactly what excellence looks like.',
      },
      {
        q: 'Why is diversity of thought valuable in software teams?',
        options: [
          'Different backgrounds uncover edge cases, accessibility needs, and creative solutions.',
          'Everyone should think identically.',
          'It slows down brainstorming.',
        ],
        best: 0,
        explanation: 'Varied perspectives build stronger, more inclusive products.',
      },
    ],
  },
  {
    id: 'Time Management',
    summary: 'Prioritizing high-impact work, avoiding burnout, and hitting realistic deadlines.',
    guidelines: [
      'Use Eisenhower prioritization (Urgent vs Important) before starting each day.',
      'Protect 60–90 minute deep-work blocks with notifications paused.',
      'Break large goals into small shippable checkpoints and flag scope risks early.',
    ],
    questions: [
      {
        q: 'You have 3 tasks: a critical login bug affecting users, a minor color tweak, and a nice-to-have refactor. Which comes first?',
        options: [
          'The minor color tweak because it is easiest.',
          'The critical login bug blocking users, while communicating timelines for the rest.',
          'The long-term refactor first.',
        ],
        best: 1,
        explanation: 'Fixing high-impact user blockers protects reliability first.',
      },
      {
        q: 'What is the Eisenhower Matrix used for?',
        options: [
          'Sorting SQL rows.',
          'Categorizing tasks by Urgency and Importance to decide what to do now, schedule, delegate, or drop.',
          'Measuring CPU clock speed.',
        ],
        best: 1,
        explanation: 'Separating urgent noise from truly important goals prevents reactive busyness.',
      },
      {
        q: 'Why does constant context switching between coding, Slack, and emails kill productivity?',
        options: [
          'Each interruption costs 15–20 minutes of cognitive refocus time.',
          'Computers slow down when Slack is open.',
          'It doesn’t—multitasking is faster.',
        ],
        best: 0,
        explanation: 'Batching messages preserves deep engineering flow.',
      },
      {
        q: 'You estimate a feature will take 2 days, but halfway through day 1 you discover legacy complexity. Best move?',
        options: [
          'Pull an all-nighter silently.',
          'Update the team early with the new estimate or a phased MVP option.',
          'Skip writing tests to hit the old guess.',
        ],
        best: 1,
        explanation: 'Re-estimating transparently beats burning out or shipping broken code.',
      },
      {
        q: 'What is "timeboxing" when debugging or researching a new library?',
        options: [
          'Working infinitely until solved.',
          'Setting a strict window (e.g. 45 mins) to explore before asking for help or changing approach.',
          'Ignoring deadlines.',
        ],
        best: 1,
        explanation: 'Timeboxing prevents rabbit holes and keeps momentum high.',
      },
      {
        q: 'How does the Pomodoro or 90-minute focus block technique help students and devs?',
        options: [
          'It creates structured focus sprints balanced with short recovery breaks.',
          'It forces 12 hours straight with no water.',
          'It only works for reading.',
        ],
        best: 0,
        explanation: 'Regular breaks sustain sharp concentration all day.',
      },
      {
        q: 'Your calendar is packed with back-to-back optional meetings leaving zero time to code. What should you do?',
        options: [
          'Attend every single one passively.',
          'Politely decline optional meetings where notes suffice, and block focus hours on your calendar.',
          'Skip mandatory sprint demos.',
        ],
        best: 1,
        explanation: 'Guarding maker time ensures deliverables actually get built.',
      },
      {
        q: 'Why is breaking a 2-week task into 2-hour milestones effective?',
        options: [
          'Small milestones reduce procrastination and give clear daily progress signals.',
          'It creates extra work.',
          'It hides complexity.',
        ],
        best: 0,
        explanation: 'Concrete next steps overcome overwhelm and surface blockers fast.',
      },
      {
        q: 'What is the "Eat the Frog" productivity principle?',
        options: [
          'Avoid hard tasks until Friday evening.',
          'Tackle your most important, challenging task first while your mental energy is highest.',
          'Only do easy inbox tasks.',
        ],
        best: 1,
        explanation: 'Finishing the hardest priority early builds huge daily momentum.',
      },
      {
        q: 'When preparing for placements alongside college coursework, how should you schedule study?',
        options: [
          'Cram 14 hours only on Sunday night.',
          'Dedicate a consistent 1–2 hour daily block (e.g. DSA/roadmap + project) and track streaks.',
          'Wait until the night before interviews.',
        ],
        best: 1,
        explanation: 'Daily consistency beats sporadic cramming for long-term retention.',
      },
      {
        q: 'How can you handle perfectionism that prevents you from shipping projects?',
        options: [
          'Polish button shadows for 3 weeks before testing core logic.',
          'Ship a clean working v1 end-to-end first, then iterate on polish.',
          'Never deploy anything.',
        ],
        best: 1,
        explanation: 'Iterative delivery validates real value early.',
      },
      {
        q: 'What should go on tomorrow’s task list before you finish work today?',
        options: [
          'Nothing—figure it out at noon tomorrow.',
          'Your top 1–3 priorities so you start tomorrow with immediate clarity.',
          'A list of 45 random wishes.',
        ],
        best: 1,
        explanation: 'Planning tomorrow the night before eliminates morning decision fatigue.',
      },
      {
        q: 'You receive two "urgent" requests from two different managers simultaneously. How do you decide?',
        options: [
          'Panic and switch back and forth every 5 minutes.',
          'Explain both requests briefly and ask them to align on which takes #1 priority.',
          'Ignore both.',
        ],
        best: 1,
        explanation: 'Making competing priorities visible resolves conflicts cleanly.',
      },
      {
        q: 'Why should you add a 20% buffer to software time estimates?',
        options: [
          'To slack off.',
          'Real projects always include testing, PR reviews, edge cases, and integration surprises.',
          'Just to double numbers.',
        ],
        best: 1,
        explanation: 'Coding is only part of shipping; reviews and testing take real time.',
      },
      {
        q: 'What is the danger of "busyness" vs "effectiveness"?',
        options: [
          'Answering chats all day feels busy, while shipping core priorities creates real impact.',
          'They are identical.',
          'Busyness always gets promoted.',
        ],
        best: 0,
        explanation: 'Outcomes matter more than hours spent looking busy.',
      },
      {
        q: 'How can automating repetitive tasks (scripts, templates, shortcuts) save time?',
        options: [
          'Small daily savings compound into dozens of hours over a semester or year.',
          'Automation is only for huge companies.',
          'Manual repetition is safer.',
        ],
        best: 0,
        explanation: 'Smart tooling frees mental bandwidth for creative work.',
      },
      {
        q: 'When you feel stuck on a bug for over an hour, what often helps most?',
        options: [
          'Staring at the same line angrily for 4 more hours.',
          'Taking a 10-minute walk, explaining the bug aloud (rubber ducking), or asking a peer.',
          'Deleting the repository.',
        ],
        best: 1,
        explanation: 'Stepping back resets tunnel vision.',
      },
      {
        q: 'Why is saying "No" (or "Not right now") an essential time management skill?',
        options: [
          'Every "yes" to low-value work is an implicit "no" to your top priorities.',
          'Good teammates always say yes to everything.',
          'Saying no is disrespectful.',
        ],
        best: 0,
        explanation: 'Focused boundaries protect quality on high-priority commitments.',
      },
      {
        q: 'What is the best way to manage browser tabs and research overload?',
        options: [
          'Keep 120 tabs open forever.',
          'Bookmark key docs into a folder or project notes and close finished tabs.',
          'Buy more RAM every week.',
        ],
        best: 1,
        explanation: 'Clean workspaces keep focus sharp.',
      },
      {
        q: 'During exam or interview prep week, how should you handle social media distractions?',
        options: [
          'Check reels every 3 minutes.',
          'Use app timers or keep your phone in another room during focus blocks.',
          'Keep notifications buzzing on your desk.',
        ],
        best: 1,
        explanation: 'Removing friction to distraction preserves deep attention.',
      },
      {
        q: 'What is Parkinson’s Law in time management?',
        options: [
          'Work expands to fill the time available for its completion.',
          'Code runs slower on Fridays.',
          'Meetings always end early.',
        ],
        best: 0,
        explanation: 'Setting realistic mini-deadlines prevents tasks from dragging.',
      },
      {
        q: 'How should you batch similar low-energy tasks (emails, form fills, PR cleanups)?',
        options: [
          'Scatter them randomly into peak morning focus hours.',
          'Group them into one 30-minute afternoon window.',
          'Never do them.',
        ],
        best: 1,
        explanation: 'Saving peak energy for hard problems maximizes output.',
      },
      {
        q: 'Why is tracking your actual time spent for 3 days eye-opening?',
        options: [
          'It reveals hidden time leaks you didn’t notice.',
          'It is only for billable lawyers.',
          'It takes more time than working.',
        ],
        best: 0,
        explanation: 'Awareness is the first step to reclaiming wasted hours.',
      },
      {
        q: 'When working on a multi-week capstone project, when should integration happen?',
        options: [
          'Two hours before the final demo.',
          'Continuously every few days so frontend/backend mismatches surface early.',
          'Never.',
        ],
        best: 1,
        explanation: 'Early integration avoids catastrophic deadline surprises.',
      },
      {
        q: 'What helps you recover energy on busy weeks without losing Monday momentum?',
        options: [
          'Working 16 hours daily with 4 hours of sleep.',
          'Protecting consistent sleep, light exercise, and real off-screen rest.',
          'Skipping meals.',
        ],
        best: 1,
        explanation: 'Rested brains solve complex problems in half the time.',
      },
      {
        q: 'If a recurring meeting consistently has no agenda or outcome, what should you suggest?',
        options: [
          'Keep sitting through it silently.',
          'Propose switching to an async update or requiring an agenda 24h prior.',
          'Just stop showing up unannounced.',
        ],
        best: 1,
        explanation: 'Constructive meeting hygiene saves time for the entire team.',
      },
      {
        q: 'What is the 2-Minute Rule?',
        options: [
          'If a quick task takes under 2 minutes (e.g. a quick confirmation), do it immediately instead of tracking it.',
          'Never work more than 2 minutes.',
          'Wait 2 minutes before typing.',
        ],
        best: 0,
        explanation: 'Clearing tiny items prevents mental clutter.',
      },
      {
        q: 'How should you handle unexpected urgent interruptions mid-flow?',
        options: [
          'Forget what you were doing completely.',
          'Jot a 1-line breadcrumb ("Next: test line 42 edge case") before switching so resuming is instant.',
          'Close your IDE unsaved.',
        ],
        best: 1,
        explanation: 'Breadcrumbs slash the cost of context switching.',
      },
      {
        q: 'Which metric best measures weekly learning progress on a career roadmap?',
        options: [
          'Number of YouTube playlists bookmarked.',
          'Skills applied in working code, quizzes passed, and consistent daily check-ins.',
          'Hours spent staring at tutorials without coding.',
        ],
        best: 1,
        explanation: 'Active building beats passive watching every time.',
      },
      {
        q: 'Why is saying "I will send this by 4 PM Thursday" better than "Soon"?',
        options: [
          'Specific commitments create accountability and remove follow-up guesswork.',
          '"Soon" is less stressful because you never commit.',
          'Dates don’t matter.',
        ],
        best: 0,
        explanation: 'Clear expectations build professional reliability.',
      },
      {
        q: 'When studying for multiple job skills (e.g. React + DSA + System Design), what works best?',
        options: [
          'Try 8 topics in one day for 10 minutes each.',
          'Focus on 1–2 complementary tracks per block so depth builds cleanly.',
          'Switch careers every Tuesday.',
        ],
        best: 1,
        explanation: 'Focused blocks build real competence instead of surface familiarity.',
      },
      {
        q: 'What should you do when you finish a major deadline?',
        options: [
          'Immediately jump into panic mode.',
          'Take a brief moment to review lessons learned and celebrate progress before the next cycle.',
          'Delete your notes.',
        ],
        best: 1,
        explanation: 'Reflection turns experience into lasting wisdom.',
      },
      {
        q: 'How does keeping a clean, organized desktop and project folder save time?',
        options: [
          'Zero wasted minutes hunting for files, assets, or old notes.',
          'Organization has no effect.',
          'Messy folders are faster.',
        ],
        best: 0,
        explanation: 'Clean structure lowers daily friction.',
      },
      {
        q: 'If a task keeps getting pushed to "tomorrow" for 5 days straight, what is the clue?',
        options: [
          'You are lazy forever.',
          'The task is either too vague/large (break it down) or not actually important (drop/delegate it).',
          'Ignore it for 5 more days.',
        ],
        best: 1,
        explanation: 'Chronic procrastination signals unclear scoping or misaligned priority.',
      },
      {
        q: 'What is the best time to review your weekly goals?',
        options: [
          'Once a year.',
          'A 15-minute Friday afternoon or Sunday evening review.',
          'Never.',
        ],
        best: 1,
        explanation: 'Weekly reviews keep long-term goals aligned with daily actions.',
      },
      {
        q: 'Why is multitasking during lectures or meetings counterproductive?',
        options: [
          'Retention drops sharply and you miss subtle context.',
          'It doubles your learning speed.',
          'Human brains process two complex streams identically.',
        ],
        best: 0,
        explanation: 'Single-tasking delivers higher comprehension in less time.',
      },
      {
        q: 'How do checklists improve speed on recurring workflows (like deployments or resume edits)?',
        options: [
          'They prevent silly mistakes that cost hours of rework.',
          'They only slow experts down.',
          'Memory alone is always better.',
        ],
        best: 0,
        explanation: 'Pilots and surgeons use checklists to eliminate preventable errors.',
      },
      {
        q: 'What happens when you over-commit to 5 side projects at once?',
        options: [
          'All 5 finish in 1 week.',
          'Zero finished projects—better to ship 1–2 polished flagship projects.',
          'Recruiters prefer 20 half-broken repos.',
        ],
        best: 1,
        explanation: 'Finished, live work beats dozens of incomplete starts.',
      },
      {
        q: 'When commuting or waiting, how can you use micro-blocks of 10 minutes smartly?',
        options: [
          'Try writing a full backend server on your phone.',
          'Review flashcards, read one technical article, or plan your next coding block.',
          'Stress about deadlines.',
        ],
        best: 1,
        explanation: 'Matching task weight to time available keeps momentum effortless.',
      },
      {
        q: 'What is the ultimate goal of good time management?',
        options: [
          'Working 24/7 with zero rest.',
          'Achieving meaningful outcomes calmly with space for health and growth.',
          'Filling every minute with spreadsheets.',
        ],
        best: 1,
        explanation: 'Sustainable excellence outlasts short bursts of burnout.',
      },
    ],
  },
  {
    id: 'Problem Solving',
    summary: 'Structured debugging, root-cause thinking, and handling ambiguity calmly.',
    guidelines: [
      'Reproduce the issue reliably and isolate variables before guessing fixes.',
      'Clarify constraints and edge cases before jumping into implementation.',
      'Document root causes after solving tricky issues so the whole team benefits.',
    ],
    questions: [
      {
        q: 'You receive a vague feature request from a stakeholder with tight deadlines. What is the best first step?',
        options: [
          'Start coding immediately and guess missing details.',
          'Ask 3 focused clarifying questions to confirm scope, edge cases, and success criteria.',
          'Delay until someone writes a 30-page spec.',
        ],
        best: 1,
        explanation: 'Clarifying constraints upfront prevents building the wrong thing.',
      },
      {
        q: 'An API call works locally on your laptop but fails in production. How do you debug systematically?',
        options: [
          'Randomly rewrite frontend components.',
          'Compare environment variables, CORS/network logs, and exact server error responses.',
          'Restart your laptop 5 times.',
        ],
        best: 1,
        explanation: 'Comparing environment diffs isolates the root cause quickly.',
      },
      {
        q: 'What is "binary search debugging" (or divide-and-conquer)?',
        options: [
          'Checking halfway along the data pipeline (e.g. DB → API → UI) to isolate where data breaks.',
          'Only using binary numbers.',
          'Deleting half your codebase.',
        ],
        best: 0,
        explanation: 'Splitting the problem space cuts debugging time dramatically.',
      },
      {
        q: 'In a coding interview, you are stuck on optimizing an O(n²) brute-force solution. What should you do?',
        options: [
          'Give up immediately.',
          'Explain the working brute-force baseline first, identify the repeated work, and explore hash maps or sorting.',
          'Stay silent for 10 minutes.',
        ],
        best: 1,
        explanation: 'Working baseline → bottleneck identification is the textbook path to optimal solutions.',
      },
      {
        q: 'Why is reproducing a bug consistently step #1 before attempting a fix?',
        options: [
          'Otherwise you cannot verify whether your fix actually worked.',
          'It isn’t needed—just guess.',
          'Users don’t care if it still happens.',
        ],
        best: 0,
        explanation: 'Reliable reproduction turns mystery bugs into verifiable engineering problems.',
      },
      {
        q: 'What is "rubber duck debugging"?',
        options: [
          'Buying toys for your desk.',
          'Explaining your code line-by-line out loud, which frequently reveals flawed assumptions immediately.',
          'Ignoring error logs.',
        ],
        best: 1,
        explanation: 'Articulating logic forces your brain to inspect what the code actually does vs what you assumed.',
      },
      {
        q: 'When evaluating two libraries to solve a problem, what factors matter most?',
        options: [
          'Whichever has the coolest logo.',
          'Maintenance activity, bundle/runtime fit, documentation quality, and team familiarity.',
          'Always pick the newest 2-day-old repo.',
        ],
        best: 1,
        explanation: 'Pragmatic evaluation avoids adopting brittle dependencies.',
      },
      {
        q: 'What is the "Five Whys" technique?',
        options: [
          'Annoying teammates with endless questions.',
          'Asking "why" iteratively to move past surface symptoms to the true systemic root cause.',
          'Writing 5 unit tests.',
        ],
        best: 1,
        explanation: 'Fixing symptoms guarantees repeat bugs; fixing root causes solves them permanently.',
      },
      {
        q: 'A user reports "The page is slow." How do you turn this vague complaint into an engineering problem?',
        options: [
          'Tell them to buy faster Wi-Fi.',
          'Measure Network API latency, bundle size, and render profiling to pinpoint the bottleneck.',
          'Add random setTimeout calls.',
        ],
        best: 1,
        explanation: 'Profiling with real numbers prevents premature optimization in the wrong place.',
      },
      {
        q: 'When designing a form or API, what edge cases should you consider early?',
        options: [
          'Only ideal valid inputs.',
          'Empty states, huge inputs, duplicate submissions, network failures, and unauthorized access.',
          'Edge cases are optional.',
        ],
        best: 1,
        explanation: 'Defensive design makes systems resilient in real-world use.',
      },
      {
        q: 'If a quick patch fixes a symptom today while a cleaner refactor takes 2 days, what is a smart engineering approach?',
        options: [
          'Never fix anything until a full rewrite.',
          'Ship the safe minimal fix to restore users, and file a tracked ticket for the proper cleanup.',
          'Leave messy hacks undocumented forever.',
        ],
        best: 1,
        explanation: 'Balancing urgency with tracked tech-debt cleanup keeps systems healthy.',
      },
      {
        q: 'Why is reading the full error message carefully often faster than immediately Googling?',
        options: [
          'Error messages frequently name the exact file, line, and mismatched type.',
          'Error messages are always lies.',
          'Googling is banned.',
        ],
        best: 0,
        explanation: 'Careful reading saves wasted searches.',
      },
      {
        q: 'How should you test a complex bug fix before merging?',
        options: [
          'Click one button once and merge.',
          'Write a failing test that reproduces the bug first, apply the fix, and verify the test passes.',
          'Let users test in production.',
        ],
        best: 1,
        explanation: 'Regression tests ensure fixed bugs never silently return.',
      },
      {
        q: 'What is "first-principles thinking" in problem solving?',
        options: [
          'Blindly copying whatever tutorial code you see first.',
          'Breaking a problem down to fundamental truths and constraints, then reasoning upward.',
          'Always using the first search result.',
        ],
        best: 1,
        explanation: 'First-principles reasoning unlocks creative, tailored architectures.',
      },
      {
        q: 'When stuck choosing between 3 uncertain architectural options, what reduces risk fastest?',
        options: [
          'Debating hypothetically for 3 weeks.',
          'Building a tiny 2-hour proof-of-concept spike to test the trickiest assumption.',
          'Flipping a coin.',
        ],
        best: 1,
        explanation: 'Small prototypes replace speculation with evidence.',
      },
      {
        q: 'Why is changing only ONE variable at a time important during debugging?',
        options: [
          'If you change 5 things at once, you never know which change actually fixed or broke it.',
          'It isn’t—change everything simultaneously.',
          'Compilers forbid multiple edits.',
        ],
        best: 0,
        explanation: 'Controlled experiments produce reliable conclusions.',
      },
      {
        q: 'What should you do after solving a really tricky configuration or environment bug?',
        options: [
          'Forget it immediately.',
          'Write a brief note in the README or team wiki so nobody loses hours on it again.',
          'Keep it secret as job security.',
        ],
        best: 1,
        explanation: 'Documented solutions multiply team velocity.',
      },
      {
        q: 'When analyzing an unfamiliar codebase, what is the best entry point?',
        options: [
          'Reading random helper files alphabetically.',
          'Tracing one user action from route/UI entry point down to the database model.',
          'Rewriting folder names.',
        ],
        best: 1,
        explanation: 'Following a live request path maps the architecture naturally.',
      },
      {
        q: 'Why is checking assumptions ("Is the server actually running the latest code?") crucial?',
        options: [
          'Countless hours are lost debugging stale builds, wrong ports, or cached responses.',
          'Assumptions are always true.',
          'Never verify basics.',
        ],
        best: 0,
        explanation: 'Sanity-checking fundamentals saves hours of frustration.',
      },
      {
        q: 'What does "premature optimization is the root of all evil" warn against?',
        options: [
          'Never caring about performance.',
          'Overcomplicating code for theoretical micro-gains before measuring real bottlenecks.',
          'Writing clean functions.',
        ],
        best: 1,
        explanation: 'Make it clear and correct first, then profile and optimize where it actually matters.',
      },
      {
        q: 'How can sketching on paper or a whiteboard help solve algorithmic problems?',
        options: [
          'Visualizing pointers, state transitions, and edge cases reveals patterns invisible in raw code.',
          'Paper is outdated.',
          'It slows down thinking.',
        ],
        best: 0,
        explanation: 'Externalizing state frees working memory for deeper reasoning.',
      },
      {
        q: 'You notice an unusual spike in failed requests in logs. What is your first diagnostic step?',
        options: [
          'Delete the logs.',
          'Check what changed recently (deployments, config, traffic surge, third-party outages) and group errors by endpoint/status.',
          'Reboot everything blindly.',
        ],
        best: 1,
        explanation: 'Correlating timelines and error patterns narrows the culprit immediately.',
      },
      {
        q: 'What makes a problem statement well-defined?',
        options: [
          '"Make the app better."',
          'Clear current state, desired outcome, constraints, and how success will be measured.',
          '"Fix everything by Monday."',
        ],
        best: 1,
        explanation: 'Clear criteria guide focused solutions.',
      },
      {
        q: 'If a third-party API rate-limits your requests, what are practical solutions?',
        options: [
          'Spam requests even faster.',
          'Cache responses, batch requests, and implement exponential backoff with retries.',
          'Hardcode fake data permanently.',
        ],
        best: 1,
        explanation: 'Caching and backoff solve rate limits cleanly and respectfully.',
      },
      {
        q: 'Why is asking "What if this scales 100x?" useful during system design?',
        options: [
          'It exposes bottlenecks like unbounded queries, missing indexes, or single-server state.',
          'Every toy script needs 100 servers on day 1.',
          'It is irrelevant.',
        ],
        best: 0,
        explanation: 'Checking scale assumptions catches fragile bottlenecks early.',
      },
      {
        q: 'When AI coding tools generate a suggested fix, what is the responsible engineering habit?',
        options: [
          'Paste blindly without reading.',
          'Understand every line, check edge cases/security, and run tests to verify.',
          'Never read diffs.',
        ],
        best: 1,
        explanation: 'You own the reliability and security of every line you ship.',
      },
      {
        q: 'What is the "XY Problem" when asking for help?',
        options: [
          'Asking about your attempted workaround Y instead of explaining the real root problem X you want to solve.',
          'A math equation.',
          'Using X and Y coordinates.',
        ],
        best: 0,
        explanation: 'Sharing your end goal often unlocks a far simpler solution.',
      },
      {
        q: 'How do you handle a problem that seems completely overwhelming at first glance?',
        options: [
          'Give up.',
          'Decompose it into independent sub-problems and solve the smallest verifiable piece first.',
          'Try to solve all pieces simultaneously in your head.',
        ],
        best: 1,
        explanation: 'Decomposition turns intimidating problems into manageable steps.',
      },
      {
        q: 'What is a "blameless post-mortem"?',
        options: [
          'Ignoring outages completely.',
          'Analyzing an incident to fix system/process gaps without punishing individuals.',
          'Firing whoever wrote the code.',
        ],
        best: 1,
        explanation: 'Blameless reviews encourage honesty and build safer systems.',
      },
      {
        q: 'Why should input validation happen on BOTH frontend and backend?',
        options: [
          'Frontend gives instant user feedback; backend guarantees security since clients can be bypassed.',
          'Frontend validation alone is unhackable.',
          'Backend validation is optional.',
        ],
        best: 0,
        explanation: 'UX and security require layered validation.',
      },
      {
        q: 'When two metrics conflict (e.g. faster speed vs higher accuracy), what guides the decision?',
        options: [
          'User needs and business context (e.g. medical accuracy vs instant autocomplete speed).',
          'Always pick speed.',
          'Always pick accuracy.',
        ],
        best: 0,
        explanation: 'Context determines the right trade-off.',
      },
      {
        q: 'How do logs, metrics, and traces work together when diagnosing distributed bugs?',
        options: [
          'Metrics alert you something is wrong, traces show where time/errors occurred, logs reveal detailed context.',
          'They are all identical.',
          'Only console.log is needed.',
        ],
        best: 0,
        explanation: 'Observability pillars narrow down complex issues fast.',
      },
      {
        q: 'What is a "sanity check" on data or calculations?',
        options: [
          'Checking whether an output makes basic intuitive sense (e.g. ATS score isn’t 150% or negative).',
          'Deleting data.',
          'Skipping QA.',
        ],
        best: 0,
        explanation: 'Quick bounds checks catch logic bugs before users ever see them.',
      },
      {
        q: 'Why is version control (`git`) a safety net for experimentation?',
        options: [
          'You can branch freely, test bold ideas, and revert cleanly if an experiment fails.',
          'Git only stores final code.',
          'Branches slow down computers.',
        ],
        best: 0,
        explanation: 'Safe experimentation accelerates creative problem solving.',
      },
      {
        q: 'When debugging CSS layout misalignment, what tool saves the most time?',
        options: [
          'Guessing random pixel margins.',
          'Browser DevTools Inspector (box model, flex/grid overlays, computed styles).',
          'Rewriting HTML from scratch.',
        ],
        best: 1,
        explanation: 'Inspecting computed layout rules reveals issues immediately.',
      },
      {
        q: 'If a database query slows down as rows grow from 100 to 1,000,000, what is the most likely fix?',
        options: [
          'Add appropriate indexes, paginate results, and check query plans (`EXPLAIN`).',
          'Buy a bigger monitor.',
          'Convert all data to CSV.',
        ],
        best: 0,
        explanation: 'Indexes and pagination prevent full collection scans.',
      },
      {
        q: 'What is the value of writing down alternative solutions before picking one?',
        options: [
          'Your first idea is rarely optimal; comparing 2–3 options reveals cleaner trade-offs.',
          'Always code the first idea immediately.',
          'Writing options wastes 5 minutes.',
        ],
        best: 0,
        explanation: 'Brief comparison prevents architectural dead-ends.',
      },
      {
        q: 'When a user clicks "Submit" twice quickly and creates duplicate records, how do you prevent it?',
        options: [
          'Tell users not to click fast.',
          'Disable button while submitting on UI AND enforce idempotency/unique constraints on backend.',
          'Hide the button permanently.',
        ],
        best: 1,
        explanation: 'Combining UI lock with backend idempotency solves double-submits reliably.',
      },
      {
        q: 'Why is curiosity a superpower in problem solving?',
        options: [
          'Curious engineers ask "how does this actually work under the hood?" and build deeper intuition.',
          'Curiosity distracts from work.',
          'Only memorizing syntax matters.',
        ],
        best: 0,
        explanation: 'Deep mental models make unfamiliar problems easy to diagnose.',
      },
      {
        q: 'What is the best mindset after failing to solve a tough challenge on the first try?',
        options: [
          '"I am just bad at this."',
          '"What did this attempt rule out, and what new clue did I gain?"',
          'Never try again.',
        ],
        best: 1,
        explanation: 'Iterative learning turns dead ends into stepping stones.',
      },
    ],
  },
  {
    id: 'Conflict Resolution',
    summary: 'Navigating technical, priority, and interpersonal disagreements constructively.',
    guidelines: [
      'Anchor disagreements on shared goals and measurable trade-offs rather than personal ego.',
      'Address friction early in private 1-on-1 conversations before resentment builds.',
      'Listen to understand the other person’s underlying concern before defending your view.',
    ],
    questions: [
      {
        q: 'You and a teammate disagree on REST vs GraphQL for a new feature. What resolves it fastest?',
        options: [
          'Debate personal preferences until someone gives up.',
          'List the 3 key project needs (delivery speed, payload flexibility, caching) and evaluate both objectively.',
          'Implement both secretly.',
        ],
        best: 1,
        explanation: 'Shared objective criteria turn ego debates into engineering decisions.',
      },
      {
        q: 'A teammate leaves harsh, sarcastic comments on your pull request. How should you react?',
        options: [
          'Reply with sarcasm back on the PR.',
          'Stay calm, address the technical points, and have a polite private chat about review tone.',
          'Close the PR and refuse to work with them.',
        ],
        best: 1,
        explanation: 'De-escalating publicly and aligning privately preserves professionalism.',
      },
      {
        q: 'What does "attack the problem, not the person" mean?',
        options: [
          'Ignore who caused bugs completely forever.',
          'Critique ideas, code, and trade-offs objectively without insulting teammates’ intelligence.',
          'Avoid giving any feedback.',
        ],
        best: 1,
        explanation: 'Separating ideas from identity lets teams debate passionately without hurt.',
      },
      {
        q: 'Two teammates keep arguing over naming conventions in every PR review. What is the clean fix?',
        options: [
          'Let them argue forever.',
          'Agree on a team style guide + automated linter once so reviews focus on architecture.',
          'Ban code reviews.',
        ],
        best: 1,
        explanation: 'Automating style decisions removes recurring interpersonal friction.',
      },
      {
        q: 'You realize mid-argument that the other person is actually right. What should you do?',
        options: [
          'Keep arguing anyway to save face.',
          'Acknowledge their point openly: "You’re right—that handles the edge case much better."',
          'Walk away silently.',
        ],
        best: 1,
        explanation: 'Intellectual honesty earns huge respect and builds trust.',
      },
      {
        q: 'How do "I" statements ("I feel worried the deadline might slip when...") help in conflict?',
        options: [
          'They express impact without sounding like a personal accusation ("You always ruin...").',
          'They sound selfish.',
          'They avoid stating the issue.',
        ],
        best: 0,
        explanation: 'Non-accusatory framing lowers defensiveness immediately.',
      },
      {
        q: 'When two teams blame each other for a broken integration, what should happen first?',
        options: [
          'Write long emails proving innocence.',
          'Jump on a joint call to reproduce the contract mismatch and restore service first.',
          'Escalate immediately to the CEO without debugging.',
        ],
        best: 1,
        explanation: 'Fixing the user issue together first ends finger-pointing.',
      },
      {
        q: 'A teammate repeatedly misses agreed handoff deadlines, impacting your work. Best first step?',
        options: [
          'Complain to everyone else on the team.',
          'Speak with them privately, share the impact on your workflow, and ask what’s causing delays.',
          'Do their work silently forever.',
        ],
        best: 1,
        explanation: 'Direct, empathetic conversation solves most recurring friction.',
      },
      {
        q: 'What is the difference between "compromising" and "collaborating" in conflict resolution?',
        options: [
          'Compromising splits the difference; collaborating seeks a win-win solution meeting both core needs.',
          'They mean the exact same thing.',
          'Collaborating means giving up.',
        ],
        best: 0,
        explanation: 'Understanding underlying interests often reveals creative win-win options.',
      },
      {
        q: 'During a tense meeting, tempers start rising. What is a helpful de-escalation phrase?',
        options: [
          '"Calm down, you’re overreacting!"',
          '"We both want a reliable launch—let’s take 5 minutes to list the core concerns calmly."',
          '"This meeting is pointless."',
        ],
        best: 1,
        explanation: 'Re-anchoring on shared goals cools emotions without invalidating people.',
      },
      {
        q: 'Why is telling someone "Calm down" usually counterproductive?',
        options: [
          'It makes them feel dismissed and often escalates frustration.',
          'It works 100% of the time.',
          'It is too polite.',
        ],
        best: 0,
        explanation: 'Validating that you hear their concern calms people far better.',
      },
      {
        q: 'In an interview, they ask: "Tell me about a conflict you had with a teammate." What is a red-flag answer?',
        options: [
          'Explaining a real disagreement, how you listened, and the constructive resolution.',
          'Saying "I never have conflicts because everyone agrees with me" or bashing the teammate harshly.',
          'Sharing what you learned about communication.',
        ],
        best: 1,
        explanation: 'Claiming zero conflicts or trash-talking peers signals low self-awareness.',
      },
      {
        q: 'What should you do when you are too angry to reply constructively to a message?',
        options: [
          'Type an impulsive reply immediately.',
          'Wait 15–30 minutes, take a breath, then draft a calm, factual response.',
          'Forward it to unrelated channels.',
        ],
        best: 1,
        explanation: 'Cooling off prevents permanent regret from temporary emotion.',
      },
      {
        q: 'How can mirroring ("So if I hear you right, your main concern is...") resolve conflict?',
        options: [
          'It proves you genuinely understood their perspective before offering yours.',
          'It mocks them.',
          'It wastes time.',
        ],
        best: 0,
        explanation: 'People become open to listening once they feel truly heard.',
      },
      {
        q: 'If a stakeholder demands an unrealistic feature in 1 day, how do you push back respectfully?',
        options: [
          '"No way, that’s impossible."',
          'Show what CAN ship safely in 1 day vs what needs 4 days, letting them choose the trade-off.',
          'Say yes and fail silently.',
        ],
        best: 1,
        explanation: 'Offering constructive options turns confrontation into partnership.',
      },
      {
        q: 'Why is avoiding conflict completely ("sweeping issues under the rug") harmful?',
        options: [
          'Small unspoken frustrations fester into bigger team breakdowns later.',
          'Avoidance solves everything automatically.',
          'Conflict is always bad.',
        ],
        best: 0,
        explanation: 'Healthy, respectful disagreement drives stronger decisions.',
      },
      {
        q: 'When mediating between two arguing friends on a college project team, you should:',
        options: [
          'Let each explain their view uninterrupted, summarize common ground, and agree on concrete next steps.',
          'Side loudly with one friend.',
          'Leave the group.',
        ],
        best: 0,
        explanation: 'Neutral facilitation restores fairness and momentum.',
      },
      {
        q: 'What is a "strawman" mistake in disagreements?',
        options: [
          'Exaggerating or misrepresenting the other person’s point to make it easy to attack.',
          'Testing code carefully.',
          'Using diagrams.',
        ],
        best: 0,
        explanation: 'Representing the strongest version of a peer’s argument fosters genuine trust.',
      },
      {
        q: 'If you made an unfair remark in a heated discussion earlier, what builds trust immediately?',
        options: [
          'Pretend it never happened.',
          'Offer a sincere, brief apology privately and move forward constructively.',
          'Blame stress.',
        ],
        best: 1,
        explanation: 'Owning missteps quickly repairs relationships.',
      },
      {
        q: 'When should a disagreement be escalated to a manager or tech lead?',
        options: [
          'Before even talking to your teammate.',
          'After good-faith direct discussion still leaves a critical deadlock affecting delivery.',
          'Over every tiny formatting preference.',
        ],
        best: 1,
        explanation: 'Try direct resolution first; escalate cleanly with both options summarized when deadlocked.',
      },
      {
        q: 'How can data and small experiments resolve architecture disagreements?',
        options: [
          'Benchmarking both approaches removes opinion bias.',
          'Data never helps.',
          'Experiments always take months.',
        ],
        best: 0,
        explanation: 'Empirical evidence settles debates cleanly.',
      },
      {
        q: 'What body language helps keep a difficult 1-on-1 conversation calm?',
        options: [
          'Open posture, steady eye contact, relaxed voice tone.',
          'Crossing arms and looking at your phone.',
          'Standing over them.',
        ],
        best: 0,
        explanation: 'Calm non-verbal cues signal safety and respect.',
      },
      {
        q: 'If a teammate’s work style is very different from yours (e.g. fast improviser vs detailed planner), how do you align?',
        options: [
          'Force them to be identical to you.',
          'Agree on clear interface/milestone checkpoints while letting each work in their preferred rhythm.',
          'Refuse to collaborate.',
        ],
        best: 1,
        explanation: 'Aligning on outputs instead of personal habits leverages diverse strengths.',
      },
      {
        q: 'Why are clear role definitions at the start of a project a conflict-prevention tool?',
        options: [
          'They prevent turf wars, duplicated work, and "I thought you were doing that" moments.',
          'They limit creativity.',
          'They aren’t needed.',
        ],
        best: 0,
        explanation: 'Clarity prevents friction before it begins.',
      },
      {
        q: 'What is the danger of passive-aggressive behavior (like ignoring messages or subtle jabs)?',
        options: [
          'It erodes trust silently without ever solving the actual issue.',
          'It is polite and effective.',
          'Nobody notices.',
        ],
        best: 0,
        explanation: 'Direct kindness is always healthier than veiled resentment.',
      },
      {
        q: 'How do you handle receiving conflicting instructions from two stakeholders?',
        options: [
          'Pick one secretly and surprise the other.',
          'Bring both into one brief message/sync to confirm the unified priority.',
          'Do neither.',
        ],
        best: 1,
        explanation: 'Transparent alignment prevents wasted work.',
      },
      {
        q: 'When someone admits a mistake during a conflict, what is the gracious response?',
        options: [
          '"Finally! You always mess up."',
          '"Thanks for owning that—let’s focus on fixing it together."',
          'Bring it up again next month.',
        ],
        best: 1,
        explanation: 'Grace encourages accountability across the team.',
      },
      {
        q: 'Why is focusing on future prevention better than dwelling on past blame?',
        options: [
          'You cannot change yesterday, but you can make tomorrow’s system safer.',
          'Past mistakes shouldn’t be analyzed at all.',
          'Blame motivates people.',
        ],
        best: 0,
        explanation: 'Forward-looking action creates lasting improvement.',
      },
      {
        q: 'If a debate keeps going in circles for 40 minutes, what should you propose?',
        options: [
          'Argue for 2 more hours.',
          'Timebox 5 more minutes, summarize options, or agree on a 1-week trial.',
          'Leave the call silently.',
        ],
        best: 1,
        explanation: 'Reversible trial decisions break circular debates fast.',
      },
      {
        q: 'What makes a written conflict-resolution email effective?',
        options: [
          'CC-ing 15 executives immediately.',
          'Objective facts, respectful tone, proposed next steps, and an invitation to discuss 1-on-1.',
          'All caps bold text.',
        ],
        best: 1,
        explanation: 'Calm, solution-oriented communication invites cooperation.',
      },
      {
        q: 'How does cultural awareness help prevent workplace misunderstandings?',
        options: [
          'Directness, humor, and silence norms vary across backgrounds—assuming good intent avoids false offense.',
          'Everyone communicates identically.',
          'It is irrelevant in remote teams.',
        ],
        best: 0,
        explanation: 'Assuming positive intent bridges global communication styles.',
      },
      {
        q: 'When giving tough feedback, why should it be timely rather than saved up for 6 months?',
        options: [
          'Immediate feedback is specific, actionable, and prevents small habits from snowballing.',
          'Waiting 6 months is kinder.',
          'People prefer surprise complaints.',
        ],
        best: 0,
        explanation: 'Timely kindness helps teammates adjust effortlessly.',
      },
      {
        q: 'What is "steelmanning" in a technical debate?',
        options: [
          'Summarizing your peer’s argument in its strongest, fairest form before sharing your counter-view.',
          'Refusing to budge.',
          'Using loud metaphors.',
        ],
        best: 0,
        explanation: 'Steelmanning creates high-trust, high-rigor engineering debates.',
      },
      {
        q: 'If a client disagrees with a UX change based on gut feeling, how can you resolve it?',
        options: [
          'Call their taste outdated.',
          'Propose testing both with 5 real users or checking analytics after a short A/B test.',
          'Ignore them.',
        ],
        best: 1,
        explanation: 'Real user behavior resolves subjective taste battles fairly.',
      },
      {
        q: 'What should you do when you notice tension lingering after a resolved meeting?',
        options: [
          'Send a quick warm check-in message to ensure the relationship stays strong.',
          'Avoid that person for weeks.',
          'Gossip about it.',
        ],
        best: 0,
        explanation: 'Checking in protects long-term camaraderie.',
      },
      {
        q: 'Why is separating "facts" from "interpretations" crucial in conflict?',
        options: [
          'Fact: "PR was submitted Tuesday." Interpretation: "They don’t care." Stick to facts.',
          'Interpretations are always accurate.',
          'Facts are boring.',
        ],
        best: 0,
        explanation: 'Checking stories we tell ourselves prevents unnecessary anger.',
      },
      {
        q: 'When someone brings a complaint to you about a third teammate, what is the best advice?',
        options: [
          'Amplify the gossip.',
          'Encourage them kindly to speak directly with that teammate (or offer to help facilitate).',
          'Post it publicly.',
        ],
        best: 1,
        explanation: 'Encouraging direct resolution keeps team culture clean.',
      },
      {
        q: 'How does humor help or hurt during conflict?',
        options: [
          'Gentle self-deprecating warmth can ease tension; mocking others makes conflict worse.',
          'Sarcasm always solves fights.',
          'Never smile.',
        ],
        best: 0,
        explanation: 'Kind warmth softens friction; sarcasm sharpens it.',
      },
      {
        q: 'What is the most important outcome of resolving a workplace conflict?',
        options: [
          'Proving you were 100% right.',
          'A clear path forward AND a stronger, respectful working relationship.',
          'Making the other person apologize publicly.',
        ],
        best: 1,
        explanation: 'Solutions that preserve trust are the only durable wins.',
      },
      {
        q: 'Why is curiosity ("Help me understand what led you to this design") powerful in disagreements?',
        options: [
          'You often uncover valid constraints you hadn’t seen.',
          'It shows weakness.',
          'It wastes time.',
        ],
        best: 0,
        explanation: 'Curiosity turns adversaries into co-investigators.',
      },
    ],
  },
];

const RAW_SOFT_SKILL_CATEGORIES = [
  ...APTITUDE_CATEGORIES,
  ...WORKPLACE_CATEGORIES.map((c) => ({ ...c, group: 'Workplace & Behavioral' })),
];

export const SOFT_SKILL_CATEGORIES = RAW_SOFT_SKILL_CATEGORIES.map((cat) => ({
  ...cat,
  questions: [
    ...(COMPANY_SOFT_APTITUDE_QUESTIONS[cat.id] || []),
    ...(cat.questions || []),
  ],
}));
