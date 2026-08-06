const module8 = [
  {
    title: "The Convenience Trap",

    subtitle: "When Helpful Tools Become Security Risks",

    content: `

<p>
Modern workplaces use hundreds of productivity tools. They help people write faster, communicate better, and complete tasks efficiently.
</p>

<p>
But every tool creates a question: <b>What access are we giving away?</b>
</p>


<div class="note">

<b>Learning Objectives</b><br>

• Understand risks from productivity tools<br>
• Recognize dangerous permissions<br>
• Identify unsafe data sharing practices<br>
• Learn how to use tools securely

</div>


<div class="cards">


<div class="card">

<h3>${icon('zap', {size:18})} Convenience</h3>

<p>
Tools save time and make daily work easier.
</p>

</div>


<div class="card">

<h3>${icon('unlock', {size:18})} Hidden Access</h3>

<p>
Some tools can view information users never expected.
</p>

</div>


<div class="card">

<h3>${icon('shield', {size:18})} Safe Choice</h3>

<p>
Review tools before trusting them with information.
</p>

</div>


</div>

`,
  },

  {
    title: "The Unknown Extension",

    subtitle: "A Helpful Tool With Too Much Access",

    content: `

<p>
An employee finds a free writing assistant browser extension that promises instant grammar improvements.
</p>

<p>
During installation, the extension requests permission to read and modify all website data.
</p>


<div class="cards">


<div class="card">

<h3>${icon('document', {size:18})} The Promise</h3>

<p>
The tool offers faster writing and better productivity.
</p>

</div>


<div class="card">

<h3>${icon('search', {size:18})} The Permission</h3>

<p>
The extension can access information entered into websites.
</p>

</div>


<div class="card">

<h3>${icon('alert-triangle', {size:18})} The Risk</h3>

<p>
Sensitive information may be exposed without the user realizing it.
</p>

</div>


</div>


<div class="note">

<b>Key Lesson</b><br>

A useful feature does not always mean a safe tool.

</div>

`,
  },

  {
    title: "Permission Investigation",

    subtitle: "What Is The Tool Allowed To See?",

    content: `

<p>
Before installing software, always understand the access it requests.
</p>


<div class="cards">


<div class="card">

<h3>${icon('keyboard', {size:18})} Typed Information</h3>

<p>
Some tools may process everything you enter.
</p>

</div>


<div class="card">

<h3>${icon('globe', {size:18})} Website Access</h3>

<p>
Some extensions can view information from websites you visit.
</p>

</div>


<div class="card">

<h3>${icon('cloud', {size:18})} External Servers</h3>

<p>
Your information may be sent outside your organization.
</p>

</div>


</div>


<div class="note">

<b>Security Question</b><br>

Why does this tool need this level of access?

</div>

`,
  },

  {
    title: "The Grammar Checker Scenario",

    subtitle: "Would You Install It?",

    content: `

<p>
You discover a free grammar checker extension that promises to improve your emails instantly.
</p>


<div class="card">

<h3>${icon('box', {size:18})} Extension Permission Request</h3>

<p>
"This extension can read and change all your data on websites."
</p>

</div>



<div class="quiz-options">


<button class="option" data-answer="wrong">

Install it because it improves productivity.

</button>


<button class="option" data-answer="correct">

Review the permission and verify whether it is approved.

</button>


<button class="option" data-answer="wrong">

Install it because many people use it online.

</button>


<button class="option" data-answer="wrong">

Assume browser extensions are always safe.

</button>


</div>


<div id="quizFeedback" class="feedback"></div>


`,
  },

  {
    title: "The Data Exposure Problem",

    subtitle: "What Information Are You Sharing?",

    content: `

<p>
Many online tools process information through external systems. This creates risk when users share sensitive data.
</p>


<div class="cards">


<div class="card">

<h3>${icon('x-circle', {size:18})} Customer Data</h3>

<p>
Personal or customer information should not be uploaded into unknown services.
</p>

</div>


<div class="card">

<h3>${icon('x-circle', {size:18})} Company Files</h3>

<p>
Internal documents may contain confidential information.
</p>

</div>


<div class="card">

<h3>${icon('check-circle', {size:18})} Safer Method</h3>

<p>
Use approved tools or remove sensitive information first.
</p>

</div>


</div>

`,
  },

  {
    title: "Developer Tool Risk",

    subtitle: "When Testing Creates Exposure",

    content: `

<p>
Developers often use online tools for formatting, converting, testing, or analyzing information.
</p>


<div class="cards">


<div class="card">

<h3>${icon('flask', {size:18})} Quick Solution</h3>

<p>
A free online tool solves a problem immediately.
</p>

</div>


<div class="card">

<h3>${icon('cloud', {size:18})} Data Upload</h3>

<p>
Sensitive information is sent to an unknown service.
</p>

</div>


<div class="card">

<h3>${icon('lock', {size:18})} Better Choice</h3>

<p>
Use approved internal solutions whenever possible.
</p>

</div>


</div>

`,
  },

  {
    title: "Trust But Verify",

    subtitle: "Before Adding Any New Tool",

    content: `

<div class="cards">


<div class="card">

<h3>${icon('search', {size:18})} Investigate</h3>

<p>
Understand who created the tool and why it needs access.
</p>

</div>


<div class="card">

<h3>${icon('lock', {size:18})} Review Permissions</h3>

<p>
Check what information the tool can access.
</p>

</div>


<div class="card">

<h3>${icon('building', {size:18})} Ask Security</h3>

<p>
Use approved solutions instead of unknown alternatives.
</p>

</div>


</div>


<div class="note">

<b>Golden Rule</b><br>

Never exchange security for convenience.

</div>

`,
  },

  {
    title: "Final Challenge",

    subtitle: "Choose The Secure Decision",

    content: `

<p>
A developer discovers a free online tool that converts customer information into another format. It saves several hours of work.
</p>


<div class="quiz-options">


<button class="option" data-answer="wrong">

Upload the customer information because the tool saves time.

</button>


<button class="option" data-answer="correct">

Request an approved solution from the security team.

</button>


<button class="option" data-answer="wrong">

Use it because another developer recommended it.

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
Why can productivity tools create security risks?
</p>


<div class="quiz-options">


<button class="option" data-answer="correct">

They may access or process information users share.

</button>


<button class="option" data-answer="wrong">

Because all productivity tools are dangerous.

</button>


<button class="option" data-answer="wrong">

Because productivity tools cannot improve work.

</button>


</div>


<div id="quizFeedback" class="feedback"></div>


<br>


<p>
What should you do before using a new workplace tool?</p>


<div class="quiz-options">


<button class="option" data-answer="correct">

Verify the tool and check approval status.

</button>


<button class="option" data-answer="wrong">

Install it immediately to test it.

</button>


<button class="option" data-answer="wrong">

Upload sensitive data first.

</button>


</div>

`,
  },

  {
    title: "The Convenience Defense",

    subtitle: "Smart Tools Need Smart Decisions",

    content: `

<p>
Technology should help people work better, but security must remain part of every decision.
</p>


<div class="cards">


<div class="card">

<h3>${icon('check-circle', {size:18})} Check</h3>

<p>
Understand what a tool can access.
</p>

</div>


<div class="card">

<h3>${icon('lock', {size:18})} Protect</h3>

<p>
Keep sensitive information away from unknown services.
</p>

</div>


<div class="card">

<h3>${icon('brain', {size:18})} Think</h3>

<p>
Convenience should never remove security awareness.
</p>

</div>


</div>


<div class="note">

<b>Final Thought</b><br>

The fastest solution is not always the safest solution. Smart users protect information before using new tools.

</div>


`,
  },
  {
    title: "Real-World Case Study",

    subtitle: "One Reused Password, Millions of Records Exposed",

    content: `

<div class="case-study">

<span class="case-study-badge">${icon('alert-triangle', {size:16})} Real Incident — 2023</span>

<p>
Attackers didn't breach the genetic-testing company 23andMe directly. Instead, they used usernames and passwords leaked from unrelated breaches elsewhere and tried them against 23andMe's login page &mdash; a technique called credential stuffing.
</p>

<p>
It worked on roughly 14,000 accounts whose owners had reused passwords. But because of a family-matching feature that connects genetic relatives, that initial access exposed sensitive ancestry and health-related data for about 6.9 million people, some of which was later sold online.
</p>

<div class="note">
<b>Lessons Learned</b>
<ul class="check-list">

<li>${icon('check-circle', {size:16})} Reusing a password means a breach on any site can become a breach everywhere you used it.</li>

<li>${icon('check-circle', {size:16})} A password manager makes unique passwords for every account practical.</li>

<li>${icon('check-circle', {size:16})} Turn on multi-factor authentication even when a service doesn't require it &mdash; especially for sensitive personal data.</li>

</ul>
</div>

</div>

`,
  },
];
