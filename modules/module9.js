const module9 = [
  {
    title: "The Ransomware Attack",

    subtitle: "When Your Data Becomes A Weapon",

    content: `

<p>
Ransomware is not just a technical attack. It is a business and personal disruption strategy where criminals use stolen access to lock data and demand control.
</p>


<div class="note">

<b>Learning Objectives</b><br>

• Understand how ransomware attacks begin<br>
• Recognize phishing and social engineering methods<br>
• Learn how attackers gain access<br>
• Understand the importance of updates and backups<br>
• Know how to respond safely

</div>


<div class="cards">


<div class="card">

<h3>${icon('user', {size:18})} The User</h3>

<p>
A normal action, such as opening an email, starts the attack.
</p>

</div>


<div class="card">

<h3>${icon('bug', {size:18})} The Malware</h3>

<p>
Malicious software enters the system and spreads.
</p>

</div>


<div class="card">

<h3>${icon('lock', {size:18})} The Lock</h3>

<p>
Files become unavailable and attackers demand payment.
</p>

</div>


</div>

`,
  },

  {
    title: "Inside The Attack",

    subtitle: "How Ransomware Gets In",

    content: `

<p>
Most ransomware attacks do not begin with advanced hacking. They often start with simple mistakes that attackers know how to exploit.
</p>


<div class="cards">


<div class="card">

<h3>${icon('mail', {size:18})} Step 1 — The Message</h3>

<p>
A fake email appears to come from a trusted person or company.
</p>

</div>


<div class="card">

<h3>${icon('paperclip', {size:18})} Step 2 — The Click</h3>

<p>
A user opens an attachment or follows a malicious link.
</p>

</div>


<div class="card">

<h3>${icon('laptop', {size:18})} Step 3 — The Infection</h3>

<p>
Malware enters the device and begins spreading.
</p>

</div>


<div class="card">

<h3>${icon('lock', {size:18})} Step 4 — The Extortion</h3>

<p>
Attackers lock data and demand payment.
</p>

</div>


</div>


<div class="note">

<b>Key Lesson</b><br>

A single unsafe action can become the starting point of a major attack.

</div>

`,
  },

  {
    title: "The Dangerous Attachment",

    subtitle: "Would You Open This File?",

    content: `

<p>
You receive an email from a coworker asking you to review an urgent document.
</p>


<div class="card">


<h3>${icon('mail', {size:18})} Email Preview</h3>


<p>
<b>From:</b> Sarah - Finance Team
</p>


<p>
<b>Subject:</b> Urgent Invoice Review
</p>


<p>
Please check the attached invoice before today's deadline.
</p>


<p>
<b>Attachment:</b><br>

<span style="color:#ef4444;font-weight:bold;">
Invoice_Update.zip
</span>

</p>


</div>



<div class="quiz-options">


<button class="option" data-answer="correct">

Verify with Sarah using another trusted method before opening the file.

</button>


<button class="option" data-answer="wrong">

Open the attachment because it came from a coworker.

</button>


<button class="option" data-answer="wrong">

Forward the email to others to see if they open it.

</button>


</div>


<div id="quizFeedback" class="feedback"></div>


<div class="note">

<b>Warning</b><br>

Attackers often use familiar names to make dangerous files look safe.

</div>

`,
  },

  {
    title: "The Attacker's Advantage",

    subtitle: "Why Ransomware Works",

    content: `

<p>
Ransomware attackers combine technology with human psychology. They create situations where people act quickly without checking.
</p>


<div class="cards">


<div class="card">

<h3>${icon('clock', {size:18})} Urgency</h3>

<p>
Messages create pressure so users react immediately.
</p>

</div>


<div class="card">

<h3>${icon('mask', {size:18})} Trust</h3>

<p>
Attackers pretend to be coworkers, vendors, or companies.
</p>

</div>


<div class="card">

<h3>${icon('alert-triangle', {size:18})} Fear</h3>

<p>
Threats and warnings make people ignore security checks.
</p>

</div>


</div>


<div class="note">

<b>Remember</b><br>

Attackers want you to act before you think.

</div>

`,
  },

  {
    title: "The First Defense Layer",

    subtitle: "Stop The Attack Before It Starts",

    content: `

<p>
The best ransomware defense is preventing attackers from gaining access in the first place.
</p>


<div class="cards">


<div class="card">

<h3>${icon('search', {size:18})} Verify Messages</h3>

<p>
Check unexpected emails, links, and attachments.
</p>

</div>


<div class="card">

<h3>${icon('refresh', {size:18})} Update Systems</h3>

<p>
Security updates fix weaknesses attackers may exploit.
</p>

</div>


<div class="card">

<h3>${icon('lock', {size:18})} Protect Accounts</h3>

<p>
Use strong passwords and multi-factor authentication.
</p>

</div>


</div>

`,
  },

  {
    title: "Password Reuse Attack",

    subtitle: "One Password Can Open Many Doors",

    content: `

<p>
Attackers often test stolen passwords across multiple services. A password used in one place can create risks everywhere.
</p>


<div class="cards">


<div class="card">

<h3>${icon('unlock', {size:18})} Data Leak</h3>

<p>
A password is exposed from another website.
</p>

</div>


<div class="card">

<h3>${icon('refresh', {size:18})} Password Testing</h3>

<p>
Attackers try the same password on work accounts.
</p>

</div>


<div class="card">

<h3>${icon('building', {size:18})} Business Impact</h3>

<p>
A personal mistake can become an organizational problem.
</p>

</div>


</div>


<div class="note">

<b>Security Habit</b><br>

Never reuse your workplace password on personal websites.

</div>

`,
  },

  {
    title: "Backup Investigation",

    subtitle: "What Happens After The Attack?",

    content: `

<p>
A company is hit by ransomware and employees cannot access important files.
</p>


<div class="cards">


<div class="card">

<h3>${icon('x-circle', {size:18})} No Backup</h3>

<p>
The organization may lose access to critical information.
</p>

</div>


<div class="card">

<h3>${icon('document', {size:18})} Protected Backup</h3>

<p>
A clean backup can help restore operations.
</p>

</div>


<div class="card">

<h3>${icon('shield', {size:18})} Recovery Plan</h3>

<p>
Preparation reduces damage during an attack.
</p>

</div>


</div>

`,
  },

  {
    title: "Ransomware Decision Simulator",

    subtitle: "What Would You Do?",

    content: `

<p>
You receive an urgent email from your manager asking you to open a document immediately. The request feels unusual.
</p>


<div class="quiz-options">


<button class="option" data-answer="wrong">

Open the file because it came from your manager.

</button>


<button class="option" data-answer="correct">

Confirm the request using another trusted communication method.

</button>


<button class="option" data-answer="wrong">

Share the file with coworkers to test it.

</button>


</div>


<div id="quizFeedback" class="feedback"></div>

`,
  },

  {
    title: "Knowledge Check",

    subtitle: "Test Your Understanding",

    content: `

<p>
Why do attackers use phishing emails for ransomware?
</p>


<div class="quiz-options">


<button class="option" data-answer="correct">

They use human trust to gain access.

</button>


<button class="option" data-answer="wrong">

Because computers cannot be protected.

</button>


<button class="option" data-answer="wrong">

Because ransomware only affects emails.

</button>


</div>


<div id="quizFeedback" class="feedback"></div>


<br>


<p>
What is the best protection after a ransomware attack?
</p>


<div class="quiz-options">


<button class="option" data-answer="correct">

Maintain reliable backups and recovery plans.

</button>


<button class="option" data-answer="wrong">

Pay immediately without checking.

</button>


<button class="option" data-answer="wrong">

Ignore security updates.

</button>


</div>

`,
  },

  {
    title: "The Ransomware Defense",

    subtitle: "Think Before You Click",

    content: `

<p>
Ransomware succeeds when attackers combine technical tools with human mistakes.
</p>


<div class="cards">


<div class="card">

<h3>${icon('check-circle', {size:18})} Verify</h3>

<p>
Check unexpected messages before opening files.
</p>

</div>


<div class="card">

<h3>${icon('lock', {size:18})} Protect</h3>

<p>
Use strong authentication and updated systems.
</p>

</div>


<div class="card">

<h3>${icon('document', {size:18})} Recover</h3>

<p>
Maintain backups before an attack happens.
</p>

</div>


</div>


<div class="note">

<b>Final Thought</b><br>

Ransomware prevention is not one action. It is a combination of awareness, protection, and preparation.

</div>

`,
  },
  {
    title: "Real-World Case Study",

    subtitle: "A Ten-Minute Phone Call Took Down a Casino Empire",

    content: `

<div class="case-study">

<span class="case-study-badge">${icon('alert-triangle', {size:16})} Real Incident — September 2023</span>

<p>
Attackers found an MGM Resorts employee's profile on LinkedIn, then called the company's IT help desk impersonating that employee. In roughly ten minutes on the phone, they talked their way into a password and MFA reset &mdash; no malware, no hacking tools, just a convincing phone call.
</p>

<p>
That access escalated into admin-level control, and ransomware was deployed across MGM's network. Slot machines, digital room keys, and reservation systems went down for days, with the total cost estimated around $100 million.
</p>

<div class="note">
<b>Lessons Learned</b>
<ul class="check-list">

<li>${icon('check-circle', {size:16})} Help-desk identity-verification steps matter as much as any firewall.</li>

<li>${icon('check-circle', {size:16})} Many ransomware attacks start with a phone call, not a technical exploit.</li>

<li>${icon('check-circle', {size:16})} Regularly back up critical systems and rehearse recovery so an attack can't hold the whole business hostage.</li>

</ul>
</div>

</div>

`,
  },
];
