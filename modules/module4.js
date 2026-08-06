const module4 = [
  {
    title: "The Extension Trap",

    subtitle: "When A Helpful Tool Becomes A Security Threat",

    content: `

<p>
Browser extensions can make work easier by adding useful features and improving productivity.
</p>

<p>
However, attackers create fake extensions that look trustworthy while secretly collecting information or creating security risks.
</p>


<div class="note">

<b>Learning Objectives</b><br>

• Understand how malicious extensions work<br>
• Recognize fake software campaigns<br>
• Learn why permissions matter<br>
• Verify tools before installation

</div>


<div class="cards">


<div class="card">

<h3>${icon('zap', {size:18})} Convenience</h3>

<p>
Extensions can improve daily tasks and save time.
</p>

</div>


<div class="card">

<h3>${icon('alert-triangle', {size:18})} Hidden Risk</h3>

<p>
Unsafe extensions may access sensitive browser information.
</p>

</div>


<div class="card">

<h3>${icon('shield', {size:18})} Safe Choice</h3>

<p>
Always verify before installing new tools.
</p>

</div>


</div>

`,
  },

  {
    title: "The Fake Extension Campaign",

    subtitle: "How Attackers Build Trust",

    content: `

<p>
Attackers rarely begin with a direct attack. They first create something that looks useful and earns user confidence.
</p>


<div class="cards">


<div class="card">

<h3>${icon('mask', {size:18})} Create The Copy</h3>

<p>
A fake extension is designed to look like a popular tool.
</p>

</div>


<div class="card">

<h3>${icon('megaphone', {size:18})} Spread The Message</h3>

<p>
Attackers use emails, advertisements, and fake websites.
</p>

</div>


<div class="card">

<h3>${icon('unlock', {size:18})} Gain Access</h3>

<p>
After installation, the extension may collect information.
</p>

</div>


</div>


<div class="note">

<b>Key Lesson</b><br>

A professional appearance does not prove a tool is safe.

</div>

`,
  },

  {
    title: "The Perfect Timing Attack",

    subtitle: "When Familiar Events Create Trust",

    content: `

<p>
You attend an AI training session at work. The next day, you receive an email offering a free AI productivity extension.
</p>


<p>
The timing makes the message feel believable, but the extension has not been approved.
</p>


<div class="cards">


<div class="card">

<h3>${icon('brain', {size:18})} Social Engineering</h3>

<p>
Attackers use recent events to lower your suspicion.
</p>

</div>


<div class="card">

<h3>${icon('mail', {size:18})} Fake Message</h3>

<p>
The email appears professional and official.
</p>

</div>


<div class="card">

<h3>${icon('alert-triangle', {size:18})} Hidden Threat</h3>

<p>
The real goal is installing unsafe software.
</p>

</div>


</div>

`,
  },

  {
    title: "Extension Investigation",

    subtitle: "Would You Install This Tool?",

    content: `

<p>
You receive a message saying your company provides a free AI browser extension. A download link is included.
</p>


<div class="quiz-options">


<button class="option" data-answer="wrong">

Install it because the message looks official.

</button>


<button class="option" data-answer="correct">

Verify with IT or check the approved software list.

</button>


<button class="option" data-answer="wrong">

Install it temporarily and remove it later.

</button>


<button class="option" data-answer="wrong">

Share it with coworkers before checking.

</button>


</div>


<div id="quizFeedback1" class="feedback"></div>

`,
  },

  {
    title: "The Permission Problem",

    subtitle: "What Access Are You Giving Away?",

    content: `

<p>
Before installing any browser extension, always review the permissions it requests.
</p>


<div class="cards">


<div class="card">

<h3>${icon('key', {size:18})} Account Access</h3>

<p>
Some extensions may request access to accounts or saved information.
</p>

</div>


<div class="card">

<h3>${icon('eye', {size:18})} Browser Activity</h3>

<p>
Extensions may monitor websites and browsing behavior.
</p>

</div>


<div class="card">

<h3>${icon('keyboard', {size:18})} User Input</h3>

<p>
Some malicious tools may capture information entered online.
</p>

</div>


</div>


<div class="note">

<b>Security Question</b><br>

Why does this extension need this permission?

</div>

`,
  },

  {
    title: "The Hidden Malware",

    subtitle: "The Extension Was Not What It Seemed",

    content: `

<p>
The extension appeared to work normally. It opened websites and provided the promised features.
</p>

<p>
Behind the scenes, it was collecting information from the browser.
</p>


<div class="cards">


<div class="card">

<h3>${icon('bug', {size:18})} Credential Theft</h3>

<p>
Attackers may attempt to steal login information.
</p>

</div>


<div class="card">

<h3>${icon('eye', {size:18})} Monitoring</h3>

<p>
Browser activity may be tracked without permission.
</p>

</div>


<div class="card">

<h3>${icon('folder', {size:18})} Data Exposure</h3>

<p>
Private information may become available to attackers.
</p>

</div>


</div>


<div class="note">

<b>Remember</b><br>

A browser extension is software. Treat it with the same caution as any application.

</div>

`,
  },

  {
    title: "Why Extensions Are Targeted",

    subtitle: "Small Installations Can Create Big Risks",

    content: `

<p>
Attackers target extensions because users often approve access without reviewing the consequences.
</p>


<div class="cards">


<div class="card">

<h3>${icon('target', {size:18})} Trust</h3>

<p>
Users assume useful tools are safe.
</p>

</div>


<div class="card">

<h3>${icon('zap', {size:18})} Convenience</h3>

<p>
People focus on features instead of permissions.
</p>

</div>


<div class="card">

<h3>${icon('unlock', {size:18})} Access</h3>

<p>
Extensions can interact with browser data.
</p>

</div>


</div>

`,
  },

  {
    title: "Stopping Extension Attacks",

    subtitle: "Safe Installation Habits",

    content: `

<p>
Simple security habits can prevent many extension-based attacks.
</p>


<div class="cards">


<div class="card">

<h3>${icon('check-circle', {size:18})} Approved Software</h3>

<p>
Use only trusted extensions approved by your organization.
</p>

</div>


<div class="card">

<h3>${icon('search', {size:18})} Review Permissions</h3>

<p>
Understand what access the extension requires.
</p>

</div>


<div class="card">

<h3>${icon('trash', {size:18})} Remove Unused Tools</h3>

<p>
Delete extensions you no longer need.
</p>

</div>


</div>

`,
  },

  {
    title: "Final Investigation",

    subtitle: "Choose The Safe Action",

    content: `

<p>
A coworker sends you a productivity extension that promises to save hours of work. The extension is not approved by your company.
</p>


<div class="quiz-options">


<button class="option" data-answer="wrong">

Install it because your coworker recommended it.

</button>


<button class="option" data-answer="correct">

Verify with IT before installing the extension.

</button>


<button class="option" data-answer="wrong">

Install it temporarily to test safety.

</button>


<button class="option" data-answer="wrong">

Forward it to others first.

</button>


</div>


<div id="quizFeedback2" class="feedback"></div>

`,
  },

  {
    title: "Knowledge Check",

    subtitle: "What Have You Learned?",

    content: `

<p>
Which action helps prevent malicious extension attacks?
</p>


<div class="quiz-options">


<button class="option" data-answer="correct">

Check approval status and review permissions before installing.

</button>


<button class="option" data-answer="wrong">

Install extensions quickly if they look professional.

</button>


<button class="option" data-answer="wrong">

Trust every recommendation from coworkers.

</button>


</div>


<div id="quizFeedback3" class="feedback"></div>

`,
  },

  {
    title: "The Extension Defense",

    subtitle: "Convenience Requires Verification",

    content: `

<p>
Browser extensions can improve productivity, but every installation creates a security decision.
</p>

<p>
Attackers use trust and convenience to make unsafe tools appear useful. Safe habits prevent unwanted access.
</p>


<div class="cards">


<div class="card">

<h3>${icon('search', {size:18})} Verify</h3>

<p>
Check the source, approval status, and reputation before installing any extension.
</p>

</div>


<div class="card">

<h3>${icon('lock', {size:18})} Review</h3>

<p>
Understand permissions and what information the extension can access.
</p>

</div>


<div class="card">

<h3>${icon('shield', {size:18})} Protect</h3>

<p>
Remove unnecessary tools and use only trusted workplace software.
</p>

</div>


</div>


<div class="note">

<b>Final Thought</b><br>

A useful extension can save time. A verified extension protects your information.

</div>


`,
  },
  {
    title: "Real-World Case Study",

    subtitle: "A Trusted Extension Turns Malicious Overnight",

    content: `

<div class="case-study">

<span class="case-study-badge">${icon('alert-triangle', {size:16})} Real Incident — December 2024</span>

<p>
Attackers phished an employee at Cyberhaven, a browser-extension developer, to gain publishing access to its Chrome Web Store account. They used that access to push a malicious update to an extension already installed by thousands of users.
</p>

<p>
The tampered update quietly harvested cookies and login session tokens from people's browsers. Investigators later found the same attackers had compromised dozens of other Chrome extensions in a broader campaign that reached hundreds of thousands of users, timed over the year-end holidays when security teams were short-staffed.
</p>

<div class="note">
<b>Lessons Learned</b>
<ul class="check-list">

<li>${icon('check-circle', {size:16})} An extension that was safe yesterday can become malicious after a single update.</li>

<li>${icon('check-circle', {size:16})} Only install extensions you actually need, and review the permissions they request.</li>

<li>${icon('check-circle', {size:16})} Remove browser extensions you no longer use &mdash; they're a standing risk even when idle.</li>

</ul>
</div>

</div>

`,
  },
];
