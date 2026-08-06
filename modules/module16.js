const module16 = [
  {
    title: "Platform Security Fundamentals",

    subtitle: "Your Code Is Only As Safe As What It Depends On",

    content: `

<p>
Modern applications are built using more than just developer-written code.
</p>

<p>
Applications rely on open-source libraries, frameworks, APIs, and external components. Each dependency introduces another security boundary that must be protected.
</p>


<div class="cards">


<div class="card">

<h3>${icon('laptop', {size:18})} Your Code</h3>

<p>
The application logic created by your team.
</p>

</div>


<div class="card">

<h3>${icon('box', {size:18})} Dependencies</h3>

<p>
External libraries and packages your application relies on.
</p>

</div>


<div class="card">

<h3>${icon('alert-triangle', {size:18})} Vulnerabilities</h3>

<p>
Security issues inside dependencies can affect the entire application.
</p>

</div>


</div>


<div class="note">

<b>Key Message</b><br>

Application security is not only about the code you write. It is also about the tools and components you trust.

</div>

`,
  },

  {
    title: "The Dependency Chain",

    subtitle: "You Trust More Than You Can See",

    content: `

<p>
Applications often contain hidden dependencies. A package you install may rely on other packages you never directly selected.
</p>


<div class="cards">


<div class="card">

<h3><span class="step-num">1</span> Your Project</h3>

<p>
Your application depends on external components.
</p>

</div>


<div class="card">

<h3><span class="step-num">2</span> Direct Dependency</h3>

<p>
A package intentionally installed by developers.
</p>

</div>


<div class="card">

<h3><span class="step-num">3</span> Transitive Dependency</h3>

<p>
A hidden package used by another dependency.
</p>

</div>


<div class="card">

<h3><span class="step-num">4</span> Security Scanner</h3>

<p>
Tools check dependencies against known vulnerabilities.
</p>

</div>


</div>


<div class="note">

<b>Remember</b><br>

A vulnerability can exist in code you never directly wrote.

</div>

`,
  },

  {
    title: "Dependency Scanning",

    subtitle: "Finding Known Vulnerabilities Before Attackers Do",

    content: `

<p>
Dependency scanning compares installed package versions against vulnerability databases such as CVE records.
</p>


<div class="cards">


<div class="card">

<h3>${icon('search', {size:18})} Detect</h3>

<p>
Find vulnerable package versions.
</p>

</div>


<div class="card">

<h3>${icon('clipboard', {size:18})} Review</h3>

<p>
Understand severity and affected components.
</p>

</div>


<div class="card">

<h3>${icon('refresh', {size:18})} Update</h3>

<p>
Upgrade dependencies when appropriate.
</p>

</div>


</div>


<div class="note">

<b>Important</b><br>

A vulnerability alert does not always mean your application is compromised. It means investigation is required.

</div>

`,
  },

  {
    title: "Secret Scanning Protection",

    subtitle: "Stop Credentials Before They Enter History",

    content: `

<p>
A developer accidentally commits a cloud access key and attempts to push it into a repository.
</p>


<div class="card">


<h3>${icon('laptop', {size:18})} Terminal Simulation</h3>


<p>
git push origin main
</p>


<p style="color:#ef4444;font-weight:bold;">
ERROR: Secret detected<br>
Push rejected
</p>


</div>


<div class="cards">


<div class="card">

<h3>${icon('key', {size:18})} API Keys</h3>

<p>
Secrets that provide access to external services.
</p>

</div>


<div class="card">

<h3>${icon('lock', {size:18})} Passwords</h3>

<p>
Credentials that should never enter source control.
</p>

</div>


<div class="card">

<h3>${icon('cloud', {size:18})} Cloud Tokens</h3>

<p>
Sensitive access information requiring protection.
</p>

</div>


</div>


<div class="note">

<b>Security Benefit</b><br>

Push protection prevents secrets from reaching repository history.

</div>

`,
  },

  {
    title: "The Code Analysis Difference",

    subtitle: "CodeQL Understands How Your Code Behaves",

    content: `

<p>
Traditional scanners often search for suspicious text patterns. CodeQL goes further by analyzing relationships and data flow inside an application.
</p>


<div class="cards">


<div class="card">

<h3>${icon('search', {size:18})} Traditional Scan</h3>

<p>
Looks for known patterns and keywords.
</p>

</div>


<div class="card">

<h3>${icon('brain', {size:18})} CodeQL Analysis</h3>

<p>
Understands functions, variables, and data movement.
</p>

</div>


<div class="card">

<h3>${icon('alert-triangle', {size:18})} Vulnerability Detection</h3>

<p>
Finds issues based on how code actually works.
</p>

</div>


</div>


<div class="note">

<b>Example</b><br>

User Input → Database Query<br>

CodeQL can identify unsafe data flow that may lead to SQL injection.

</div>

`,
  },

  {
    title: "Security Decision",

    subtitle: "A Vulnerability Alert Appears",

    content: `

<p>
A security tool reports a high severity vulnerability inside a dependency.
</p>


<div class="quiz-options">


<button class="option" data-answer="wrong">

Immediately update production without investigation.

</button>


<button class="option" data-answer="correct">

Review the vulnerability, test the update, and apply the fix safely.

</button>


<button class="option" data-answer="wrong">

Ignore the alert because automated tools are always wrong.

</button>


</div>


<div id="quizFeedback" class="feedback"></div>


<div class="note">

<b>Why?</b><br>

Security tools provide information. Developers still make informed decisions.

</div>


`,
  },

  {
    title: "Knowledge Check",

    subtitle: "Three Questions Before You Go",

    content: `

<p>
What does dependency scanning check?
</p>


<div class="quiz-options">


<button class="option" data-answer="correct">

Package versions against known vulnerability databases.

</button>


<button class="option" data-answer="wrong">

Only the developer's own source code.

</button>


<button class="option" data-answer="wrong">

The speed of the application.

</button>


</div>


<br>


<p>
What does secret push protection do?
</p>


<div class="quiz-options">


<button class="option" data-answer="correct">

Blocks detected secrets before they enter repository history.

</button>


<button class="option" data-answer="wrong">

Deletes all old commits automatically.

</button>


<button class="option" data-answer="wrong">

Creates application backups.

</button>


</div>


<br>


<p>
What makes CodeQL different from simple scanners?
</p>


<div class="quiz-options">


<button class="option" data-answer="correct">

It analyzes code behavior and data flow.

</button>


<button class="option" data-answer="wrong">

It only checks file names.

</button>


<button class="option" data-answer="wrong">

It replaces developers completely.

</button>


</div>


`,
  },

  {
    title: "Platform Security Awareness",

    subtitle: "Great Tools. Responsible Developers.",

    content: `

<p>
Security platforms provide powerful protection, but they work best when developers use them as part of a secure workflow.
</p>


<div class="cards">


<div class="card">

<h3>${icon('box', {size:18})} Monitor Dependencies</h3>

<p>
Review vulnerability reports and update safely.
</p>

</div>


<div class="card">

<h3>${icon('lock', {size:18})} Protect Secrets</h3>

<p>
Enable secret scanning and push protection.
</p>

</div>


<div class="card">

<h3>${icon('brain', {size:18})} Analyze Code</h3>

<p>
Use CodeQL to discover security weaknesses.
</p>

</div>


</div>


<div class="note">

<b>Final Checklist</b>

<ul class="check-list">
<li>${icon('check-circle', {size:16})} Monitor dependency risks</li>
<li>${icon('check-circle', {size:16})} Prevent secret exposure</li>
<li>${icon('check-circle', {size:16})} Use code scanning tools</li>
<li>${icon('check-circle', {size:16})} Review alerts with human judgment</li>
<li>${icon('check-circle', {size:16})} Build security into everyday development</li>
</ul>

</div>


`,
  },
  {
    title: "Real-World Case Study",

    subtitle: "One Trusted Update, Thousands of Backdoors",

    content: `

<div class="case-study">

<span class="case-study-badge">${icon('alert-triangle', {size:16})} Real Incident — Discovered December 2020</span>

<p>
Attackers compromised the software build system used by IT vendor SolarWinds and inserted malicious code into a routine update for its Orion network-monitoring product.
</p>

<p>
That tampered update was digitally signed and pushed out through official channels to roughly 18,000 customers, including US government agencies and major corporations &mdash; giving attackers a quiet backdoor into many of those networks for months before anyone noticed.
</p>

<div class="note">
<b>Lessons Learned</b>
<ul class="check-list">

<li>${icon('check-circle', {size:16})} Trusted vendors and their build pipelines are high-value targets precisely because customers assume their updates are safe.</li>

<li>${icon('check-circle', {size:16})} A single compromised vendor can cascade into thousands of downstream breaches.</li>

<li>${icon('check-circle', {size:16})} Monitor for unusual behavior after updates, even ones that are officially signed and verified.</li>

</ul>
</div>

</div>

`,
  },
];
