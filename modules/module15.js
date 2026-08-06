const module15 = [
  {
    title: "Git Security Fundamentals",

    subtitle: "The Tool That Builds Together Can Also Leak Together",

    content: `

<p>
Git changed software development by allowing teams to collaborate, track changes, and maintain project history.
</p>

<p>
But Git records whatever developers commit. If sensitive information enters a repository, it can become part of the permanent history.
</p>


<div class="cards">


<div class="card">

<h3>${icon('laptop', {size:18})} Source Code</h3>

<p>
Git helps developers share and manage application code.
</p>

</div>


<div class="card">

<h3>${icon('book', {size:18})} History</h3>

<p>
Every commit creates a record of changes.
</p>

</div>


<div class="card">

<h3>${icon('alert-triangle', {size:18})} Responsibility</h3>

<p>
Security depends on what developers choose to commit.
</p>

</div>


</div>


<div class="note">

<b>Key Message</b><br>

Git is powerful, but security depends on how people use it.

</div>

`,
  },

  {
    title: "The Secret That Should Never Be Committed",

    subtitle: "One Accidental Push Can Expose Everything",

    content: `

<p>
A developer uploads project files to a public repository and accidentally includes confidential information.
</p>


<div class="cards">


<div class="card">

<h3>${icon('key', {size:18})} API Keys</h3>

<p>
Attackers can use exposed keys to access services and systems.
</p>

</div>


<div class="card">

<h3>${icon('lock', {size:18})} Passwords</h3>

<p>
Credentials inside files can provide direct access.
</p>

</div>


<div class="card">

<h3>${icon('document', {size:18})} Private Data</h3>

<p>
Internal documents may reveal sensitive information.
</p>

</div>


</div>


<div class="note">

<b>Important</b><br>

Deleting a file later does not always remove it from Git history.

</div>

`,
  },

  {
    title: "The .gitignore Shield",

    subtitle: "Tell Git What Not To Track",

    content: `

<p>
The <b>.gitignore</b> file helps prevent sensitive and unnecessary files from entering a repository.
</p>


<div class="cards">


<div class="card">

<h3>${icon('settings', {size:18})} config.yml</h3>

<p>
May contain API keys, passwords, and connection details.
</p>

</div>


<div class="card">

<h3>${icon('lock', {size:18})} .env</h3>

<p>
Often stores database passwords, tokens, and secrets.
</p>

</div>


<div class="card">

<h3>${icon('chart', {size:18})} Temporary Files</h3>

<p>
Exports, reports, and debug files should stay outside repositories.
</p>

</div>


</div>


<div class="note">

<b>Developer Rule</b><br>

Prevent secrets from entering Git instead of trying to remove them later.

</div>

`,
  },

  {
    title: "File Security Decision",

    subtitle: "Should This File Enter The Repository?",

    content: `

<p>
You are preparing a project for Git. Which files should be committed?
</p>


<div class="quiz-options">


<button class="option" data-answer="wrong">

.env containing DATABASE_PASSWORD and API_KEY

</button>


<button class="option" data-answer="wrong">

config.yml containing cloud credentials

</button>


<button class="option" data-answer="correct">

app.py containing application source code

</button>


</div>


<div id="quizFeedback" class="feedback"></div>


<div class="note">

<b>Remember</b><br>

Git should store code. Secrets should stay protected.

</div>

`,
  },

  {
    title: "The Identity Problem",

    subtitle: "Your Name In Git Does Not Prove Who You Are",

    content: `

<p>
Every Git commit contains author information such as name and email.
</p>


<p>
However, Git author details are only information provided by the user. They are not automatically verified identities.
</p>


<div class="cards">


<div class="card">

<h3>${icon('user', {size:18})} Author Name</h3>

<p>
A user can enter any name they want.
</p>

</div>


<div class="card">

<h3>${icon('mail', {size:18})} Email Address</h3>

<p>
An email field does not prove ownership.
</p>

</div>


<div class="card">

<h3>${icon('alert-triangle', {size:18})} Trust Issue</h3>

<p>
A commit history can contain false attribution.
</p>

</div>


</div>


<div class="note">

<b>Key Lesson</b><br>

Git author information is a claim, not proof.

</div>

`,
  },

  {
    title: "Commit Spoofing Demonstration",

    subtitle: "When A Fake Identity Looks Real",

    content: `

<p>
An attacker can create a commit that appears to come from another person.
</p>


<div class="card">


<h3>${icon('laptop', {size:18})} Example Command</h3>


<p>
git commit --author="Alex Chen &lt;alex.chen@company.com&gt;" -m "quick fix"
</p>


</div>


<div class="cards">


<div class="card">

<h3>${icon('x-circle', {size:18})} Without Verification</h3>

<p>
Anyone could pretend to be another developer.
</p>

</div>


<div class="card">

<h3>${icon('check-circle', {size:18})} With Signing</h3>

<p>
Cryptographic signatures provide stronger identity verification.
</p>

</div>


</div>


<div class="note">

<b>Security Insight</b><br>

A username can be copied. A private key cannot.

</div>

`,
  },

  {
    title: "Signed Commits",

    subtitle: "Turn A Claim Into Cryptographic Proof",

    content: `

<p>
GPG signed commits use cryptography to verify that a commit was created using a specific private key.
</p>


<div class="cards">


<div class="card">

<h3>${icon('lock', {size:18})} Private Key</h3>

<p>
Owned only by the developer and used to create signatures.
</p>

</div>


<div class="card">

<h3>${icon('globe', {size:18})} Public Key</h3>

<p>
Shared with others to verify the signature.
</p>

</div>


<div class="card">

<h3>${icon('check-circle', {size:18})} Verified Commit</h3>

<p>
Others can confirm the commit was signed correctly.
</p>

</div>


</div>


<div class="note">

<b>Common Commands</b><br>

gpg --gen-key<br>
git commit -S -m "message"<br>
git log --show-signature

</div>

`,
  },

  {
    title: "Security Decision",

    subtitle: "A Commit Appears Without Verification",

    content: `

<p>
You review a critical code change. The author name looks correct, but the commit has no verified signature.
</p>


<div class="quiz-options">


<button class="option" data-answer="wrong">

Merge immediately because the name matches.

</button>


<button class="option" data-answer="correct">

Contact the developer and verify the change independently.

</button>


<button class="option" data-answer="wrong">

Assume Git history is always accurate.

</button>


</div>


<div id="quizFeedback" class="feedback"></div>


`,
  },

  {
    title: "Knowledge Check",

    subtitle: "Three Questions Before You Go",

    content: `

<p>
What is the purpose of .gitignore?
</p>


<div class="quiz-options">


<button class="option" data-answer="correct">

Prevent sensitive files from being tracked by Git.

</button>


<button class="option" data-answer="wrong">

Automatically encrypt all source code.

</button>


<button class="option" data-answer="wrong">

Verify developer identities.

</button>


</div>


<br>


<p>
Why can Git author information be unreliable?
</p>


<div class="quiz-options">


<button class="option" data-answer="correct">

Anyone can manually set author details.

</button>


<button class="option" data-answer="wrong">

Git removes all author information.

</button>


<button class="option" data-answer="wrong">

Emails cannot be stored in Git.

</button>


</div>


<br>


<p>
What does a signed commit provide?
</p>


<div class="quiz-options">


<button class="option" data-answer="correct">

Cryptographic proof connected to a private key.

</button>


<button class="option" data-answer="wrong">

A guarantee that the code has no bugs.

</button>


<button class="option" data-answer="wrong">

Automatic protection from malware.

</button>


</div>


`,
  },

  {
    title: "Git Security Awareness",

    subtitle: "A Shared Tool Needs Shared Discipline",

    content: `

<p>
Secure development requires more than writing good code. Developers must protect the systems and history that support that code.
</p>


<div class="cards">


<div class="card">

<h3>${icon('check-circle', {size:18})} Prevent</h3>

<p>
Use .gitignore and keep secrets outside repositories.
</p>

</div>


<div class="card">

<h3>${icon('lock', {size:18})} Verify</h3>

<p>
Use signed commits for stronger identity assurance.
</p>

</div>


<div class="card">

<h3>${icon('brain', {size:18})} Practice</h3>

<p>
Follow secure Git workflows every day.
</p>

</div>


</div>


<div class="note">

<b>Final Thought</b><br>

Good developers protect not only the code they write, but also the history they create.

Secure Git habits build secure software.

</div>


`,
  },
  {
    title: "Real-World Case Study",

    subtitle: "A Secret Key, Public for Nearly Five Years",

    content: `

<div class="case-study">

<span class="case-study-badge">${icon('alert-triangle', {size:16})} Real Incident — Disclosed October 2022</span>

<p>
In December 2017, a subcontractor working on Toyota's T-Connect app accidentally pushed source code to a public GitHub repository. Buried inside was a hardcoded access key to a customer database.
</p>

<p>
Nobody noticed for almost five years. During that entire window, anyone who found the repository could have used that key to access email addresses and customer IDs for roughly 296,000 people.
</p>

<div class="note">
<b>Lessons Learned</b>
<ul class="check-list">

<li>${icon('check-circle', {size:16})} Never hardcode secrets, keys, or credentials directly into source code.</li>

<li>${icon('check-circle', {size:16})} Use automated secret-scanning tools on both public and private repositories.</li>

<li>${icon('check-circle', {size:16})} If a credential may ever have been exposed, rotate it &mdash; don't wait for proof it was misused.</li>

</ul>
</div>

</div>

`,
  },
];
