const module11 = [
  {
    title: "The Indirect Attack",

    subtitle: "When Attackers Use Someone You Trust",

    content: `

<p>
Cyber attackers do not always attack you directly. When they cannot trick you, they may target someone close to you and use that trusted relationship to reach you.
</p>


<div class="note">

<b>Learning Objectives</b><br>

• Understand indirect phishing and social engineering attacks<br>
• Recognize compromised trusted accounts<br>
• Identify suspicious attachments<br>
• Understand how public information helps attackers<br>
• Verify unusual requests independently

</div>


<div class="cards">


<div class="card">

<h3>${icon('user', {size:18})} You</h3>

<p>
The attacker cannot convince you directly.
</p>

</div>


<div class="card">

<h3>${icon('arrow', {size:18})} Mom</h3>

<p>
A trusted account becomes compromised.
</p>

</div>


<div class="card">

<h3>${icon('target', {size:18})} You Again</h3>

<p>
The attacker returns using a trusted identity.
</p>

</div>


</div>

`,
  },

  {
    title: "The Attack Path",

    subtitle: "How Attackers Move Through Trust",

    content: `

<p>
Attackers often follow a simple strategy: compromise someone trusted, then use that relationship to lower your suspicion.
</p>


<div class="cards">


<div class="card">

<h3><span class="step-num">1</span> Attack You Directly</h3>

<p>
Status: Blocked.
</p>

<p>
You recognize the phishing attempt and ignore it.
</p>

</div>


<div class="card">

<h3><span class="step-num">2</span> Target Your Circle</h3>

<p>
The attacker searches for friends, family, and coworkers using public information.
</p>

</div>


<div class="card">

<h3><span class="step-num">3</span> Mom's Account Compromised</h3>

<p>
The attacker gains access to a legitimate email account.
</p>

</div>


<div class="card">

<h3><span class="step-num">4</span> Reach You Again</h3>

<p>
A familiar name makes the message appear trustworthy.
</p>

</div>


</div>


<div class="note">

<b>Key Lesson</b><br>

A real account can send a dangerous message if it has been compromised.

</div>

`,
  },

  {
    title: "Email Simulator",

    subtitle: "Can You Spot The Warning Signs?",

    content: `

<p>
You receive an email that appears to come from your mother.
</p>


<div class="card">


<h3>${icon('mail', {size:18})} Email Preview</h3>


<p>
<b>From:</b> Mom
</p>


<p>
<b>Subject:</b> Can you help me with this?
</p>


<p>
Hi, can you check Jenny's test results? I attached the file for you.
</p>


<p>
<b>Attachment:</b><br>

<span style="color:#ef4444;font-weight:bold;">
test_results_for_you.pdf.exe
</span>

</p>


</div>


<div class="quiz-options">


<button class="option" data-answer="correct">

Check the sender carefully and verify with Mom before opening.

</button>


<button class="option" data-answer="wrong">

Open the file because it came from Mom.

</button>


<button class="option" data-answer="wrong">

Download the attachment because the filename looks like a PDF.

</button>


</div>


<div id="quizFeedback" class="feedback"></div>


<div class="note">

<b>Warning</b><br>

A familiar sender does not always mean a safe message.

</div>

`,
  },

  {
    title: "The Hidden Clues",

    subtitle: "What The Attacker Used",

    content: `

<p>
The attacker made the email believable by using information collected from public sources.
</p>


<div class="cards">


<div class="card">

<h3>${icon('users', {size:18})} Public Friends</h3>

<p>
Friend lists can reveal relationships between people.
</p>

</div>


<div class="card">

<h3>${icon('camera', {size:18})} Tagged Photos</h3>

<p>
Photos can reveal names, locations, and family connections.
</p>

</div>


<div class="card">

<h3>${icon('chat', {size:18})} Comments</h3>

<p>
Public conversations can reveal personal details.
</p>

</div>


</div>


<div class="note">

<b>Remember</b><br>

Information shared publicly can help attackers create convincing messages.

</div>

`,
  },

  {
    title: "OSINT Reveal",

    subtitle: "How Attackers Build Trust",

    content: `

<p>
Attackers often research targets before launching phishing attacks. This is called Open Source Intelligence (OSINT).
</p>


<div class="cards">


<div class="card">

<h3>${icon('search', {size:18})} Research</h3>

<p>
Attackers collect information from public websites and social media.
</p>

</div>


<div class="card">

<h3>${icon('puzzle', {size:18})} Connect Information</h3>

<p>
Small details are combined to create believable stories.
</p>

</div>


<div class="card">

<h3>${icon('mask', {size:18})} Create Trust</h3>

<p>
The attacker uses familiar names and situations.
</p>

</div>


</div>

`,
  },

  {
    title: "Decision Simulator",

    subtitle: "What Would You Do?",

    content: `

<p>
You receive an attachment from Mom asking you to review Jenny's test results.
</p>


<div class="quiz-options">


<button class="option" data-answer="wrong">

Open the attachment because Mom sent it.

</button>


<button class="option" data-answer="correct">

Call Mom using a saved phone number to confirm.

</button>


</div>


<div id="quizFeedback" class="feedback"></div>


`,
  },

  {
    title: "Verification Techniques",

    subtitle: "Trust But Verify",

    content: `

<p>
Verification should always happen through a separate trusted communication method.
</p>


<div class="cards">


<div class="card">

<h3>${icon('users', {size:18})} Family or Friend</h3>

<p>
• Call a saved number<br>
• Ask a shared-history question<br>
• Do not rely on the suspicious message
</p>

</div>


<div class="card">

<h3>${icon('building', {size:18})} CEO or Leader</h3>

<p>
• Verify through your manager<br>
• Confirm unusual requests<br>
• Never let urgency remove caution
</p>

</div>


</div>


<div class="note">

<b>Golden Rule</b><br>

Verify using a communication channel that the attacker cannot control.

</div>

`,
  },

  {
    title: "Knowledge Check",

    subtitle: "Test Your Understanding",

    content: `

<p>
Why did the attacker target Mom instead of you?
</p>


<div class="quiz-options">


<button class="option" data-answer="correct">

A trusted relationship lowers suspicion.

</button>


<button class="option" data-answer="wrong">

Because family accounts are always easier to hack.

</button>


<button class="option" data-answer="wrong">

Because direct attacks are impossible.

</button>


</div>


<div id="quizFeedback" class="feedback"></div>


<br>


<p>
How did the attacker know about Jenny?
</p>


<div class="quiz-options">


<button class="option" data-answer="correct">

Public information available online.

</button>


<button class="option" data-answer="wrong">

Only by guessing randomly.

</button>


<button class="option" data-answer="wrong">

Because AI knows everything.

</button>


</div>


<div id="quizFeedback" class="feedback"></div>


<br>


<p>
How should unusual requests be verified?
</p>


<div class="quiz-options">


<button class="option" data-answer="correct">

Call a trusted phone number already saved.

</button>


<button class="option" data-answer="wrong">

Reply to the suspicious email.

</button>


<button class="option" data-answer="wrong">

Trust the sender name.

</button>


</div>


`,
  },

  {
    title: "The Indirect Attack",

    subtitle: "Don't Be Paranoid. Be Verifying.",

    content: `

<p>
Attackers can compromise trusted relationships and use familiar identities to bypass your security awareness.
</p>


<div class="cards">


<div class="card">

<h3>${icon('check-circle', {size:18})} Verify</h3>

<p>
Confirm unusual requests through independent channels.
</p>

</div>


<div class="card">

<h3>${icon('search', {size:18})} Inspect</h3>

<p>
Check attachments, links, and unexpected messages carefully.
</p>

</div>


<div class="card">

<h3>${icon('brain', {size:18})} Think</h3>

<p>
A familiar name does not guarantee a safe identity.
</p>

</div>


</div>


<div class="note">

<b>Final Thought</b><br>

Never trust a digital identity solely because the name looks familiar.

Always verify before you click, share, or respond.

</div>


`,
  },
  {
    title: "Real-World Case Study",

    subtitle: "Breached Through the Air-Conditioning Vendor",

    content: `

<div class="case-study">

<span class="case-study-badge">${icon('alert-triangle', {size:16})} Real Incident — December 2013</span>

<p>
Attackers didn't go after Target's defenses directly. Instead, they stole network credentials from a small third-party HVAC vendor that had remote access into Target's systems for billing and project management.
</p>

<p>
That single stolen connection let attackers move sideways into Target's payment network, ultimately compromising roughly 40 million customers' card records during the busy holiday shopping season.
</p>

<div class="note">
<b>Lessons Learned</b>
<ul class="check-list">

<li>${icon('check-circle', {size:16})} An organization's security is only as strong as its most loosely monitored vendor connection.</li>

<li>${icon('check-circle', {size:16})} Third-party access should be limited to exactly what a vendor needs, and nothing more.</li>

<li>${icon('check-circle', {size:16})} Monitor vendor and contractor accounts for unusual activity, just like employee accounts.</li>

</ul>
</div>

</div>

`,
  },
];
