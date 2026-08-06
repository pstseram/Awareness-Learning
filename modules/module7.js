const module7 = [
  {
    title: "The Password Is Not The End",

    subtitle: "When Attackers Get Past The First Door",

    content: `

<p>
Most people think a stolen password means the attack is complete. In reality, attackers often use stolen passwords as the beginning of a larger attack.
</p>

<p>
Multi-factor authentication creates another barrier that makes account takeover much harder.
</p>


<div class="note">

<b>Learning Objectives</b><br>

• Understand why passwords are targeted<br>
• Learn how MFA stops account takeover<br>
• Recognize MFA phishing attempts<br>
• Build stronger authentication habits

</div>


<div class="cards">


<div class="card">

<h3>${icon('key', {size:18})} Password</h3>

<p>
The first layer attackers try to steal.
</p>

</div>


<div class="card">

<h3>${icon('smartphone', {size:18})} MFA</h3>

<p>
An additional security check that blocks attackers.
</p>

</div>


<div class="card">

<h3>${icon('shield', {size:18})} Protection</h3>

<p>
Multiple layers make accounts harder to compromise.
</p>

</div>


</div>

`,
  },

  {
    title: "The Attacker's Shortcut",

    subtitle: "Why Passwords Are Valuable Targets",

    content: `

<p>
Attackers know that people reuse passwords, click fake login pages, and sometimes share information under pressure.
</p>


<div class="cards">


<div class="card">

<h3>${icon('link', {size:18})} Fake Login Page</h3>

<p>
A phishing website collects usernames and passwords.
</p>

</div>


<div class="card">

<h3>${icon('refresh', {size:18})} Password Reuse</h3>

<p>
One stolen password may unlock multiple accounts.
</p>

</div>


<div class="card">

<h3>${icon('mail', {size:18})} Email Takeover</h3>

<p>
Access to email can help reset other accounts.
</p>

</div>


</div>


<div class="note">

<b>Key Lesson</b><br>

A password is valuable because it can become the key to everything connected to your identity.

</div>

`,
  },

  {
    title: "The Second Lock",

    subtitle: "How Multi-Factor Authentication Stops Attackers",

    content: `

<p>
Multi-factor authentication requires additional proof before access is granted.
</p>


<div class="cards">


<div class="card">

<h3><span class="step-num">1</span> Password</h3>

<p>
Something you know.
</p>

</div>


<div class="card">

<h3><span class="step-num">2</span> Verification</h3>

<p>
Something you have, such as an authenticator app or security key.
</p>

</div>


<div class="card">

<h3><span class="step-num">3</span> Identity</h3>

<p>
The system confirms that the real account owner is logging in.
</p>

</div>


</div>


<div class="note">

<b>Remember</b><br>

A stolen password alone should not be enough to access your account.

</div>

`,
  },

  {
    title: "Inside The Attack",

    subtitle: "A Stolen Password Meets MFA",

    content: `

<p>
An attacker has your password. They attempt to log in, but another security layer blocks them.
</p>


<div class="cards">


<div class="card">

<h3>${icon('alert-triangle', {size:18})} Step 1</h3>

<p>
Attacker enters the stolen password.
</p>

</div>


<div class="card">

<h3>${icon('smartphone', {size:18})} Step 2</h3>

<p>
MFA requests a verification code.
</p>

</div>


<div class="card">

<h3>${icon('shield', {size:18})} Step 3</h3>

<p>
The attacker cannot continue without your second factor.
</p>

</div>


</div>


`,
  },

  {
    title: "Authentication Decision",

    subtitle: "What Would You Do?",

    content: `

<p>
Your company requires stronger account protection. Which option provides the safest approach?
</p>


<div class="quiz-options">


<button class="option" data-answer="wrong">

Use the same password everywhere but make it longer.

</button>



<button class="option" data-answer="correct">

Enable MFA using an approved authentication method.

</button>



<button class="option" data-answer="wrong">

Disable MFA because it slows down login.

</button>



<button class="option" data-answer="wrong">

Store verification codes in a shared document.

</button>


</div>


<div id="quizFeedback" class="feedback"></div>


`,
  },

  {
    title: "The MFA Trap",

    subtitle: "When Attackers Target The Second Layer",

    content: `

<p>
After passwords became harder to steal, attackers started targeting the second layer of protection: the verification process itself.
</p>


<div class="cards">


<div class="card">

<h3>${icon('mask', {size:18})} Fake Support</h3>

<p>
Attackers pretend to be IT staff and ask for your verification code.
</p>

</div>



<div class="card">

<h3>${icon('clock', {size:18})} Urgency</h3>

<p>
They create pressure so you act before thinking.
</p>

</div>



<div class="card">

<h3>${icon('lock', {size:18})} Stolen Access</h3>

<p>
The code allows them to complete the login.
</p>

</div>


</div>


<div class="note">

<b>Key Lesson</b><br>

MFA protects you only when you keep the second factor private.

</div>


`,
  },

  {
    title: "The Fake IT Support Call",

    subtitle: "Would You Give Away Your Code?",

    content: `

<p>
You receive a phone call from someone claiming to be your IT department.
</p>

<p>
They say your account has a problem and ask you to read the MFA code that appears on your phone.
</p>


<div class="quiz-options">


<button class="option" data-answer="wrong">

Provide the code because they know your employee details.

</button>



<button class="option" data-answer="correct">

Refuse to share the code and contact IT through an official channel.

</button>



<button class="option" data-answer="wrong">

Share the code because they sound professional.

</button>


</div>


<div id="quizFeedback" class="feedback"></div>


`,
  },

  {
    title: "Authentication Apps",

    subtitle: "A Better Way To Verify Identity",

    content: `

<p>
Authenticator applications create temporary codes that help protect accounts even when passwords are exposed.
</p>


<div class="cards">


<div class="card">

<h3>${icon('smartphone', {size:18})} Temporary Codes</h3>

<p>
Codes change regularly and expire quickly.
</p>

</div>



<div class="card">

<h3>${icon('clock', {size:18})} Limited Time</h3>

<p>
Attackers have a smaller opportunity window.
</p>

</div>



<div class="card">

<h3>${icon('building', {size:18})} Approved Methods</h3>

<p>
Use authentication tools recommended by your organization.
</p>

</div>


</div>


<div class="note">

<b>Remember</b><br>

Security tools work best when users follow safe habits.

</div>


`,
  },

  {
    title: "Real Account Attack",

    subtitle: "A Password Has Been Exposed",

    content: `

<p>
You discover that your password appeared in a data breach. Attackers may already know it.
</p>


<div class="cards">


<div class="card">

<h3>${icon('alert-triangle', {size:18})} Risk</h3>

<p>
Attackers may try the password on other websites.
</p>

</div>



<div class="card">

<h3>${icon('refresh', {size:18})} Response</h3>

<p>
Change the password immediately.
</p>

</div>



<div class="card">

<h3>${icon('shield', {size:18})} Protection</h3>

<p>
Enable MFA to add another security layer.
</p>

</div>


</div>


`,
  },

  {
    title: "Final Challenge",

    subtitle: "Protect Your Digital Identity",

    content: `

<p>
You receive a message saying your account will be locked unless you provide your MFA verification code.
</p>


<div class="quiz-options">


<button class="option" data-answer="wrong">

Send the code quickly to avoid losing access.

</button>



<button class="option" data-answer="correct">

Ignore the request, verify independently, and report it.

</button>



<button class="option" data-answer="wrong">

Forward the code to a coworker for advice.

</button>


</div>


<div id="quizFeedback" class="feedback"></div>


`,
  },

  {
    title: "Module Summary",

    subtitle: "Key Takeaways",

    content: `

<ul>

<li>
Passwords can be stolen through phishing and other attacks.
</li>

<li>
Multi-factor authentication adds an important security layer.
</li>

<li>
Never share MFA codes, even with people claiming to be support staff.
</li>

<li>
Attackers use urgency and authority to manipulate users.
</li>

<li>
Use approved authentication methods to protect accounts.
</li>

<li>
Strong security habits reduce the chance of account takeover.
</li>

</ul>


<div class="note">

<b>Final Thought</b><br>

Your password is the first lock. MFA is the second lock that keeps attackers outside.

</div>


`,
  },
  {
    title: "Real-World Case Study",

    subtitle: "One Approved Prompt, Full Network Access",

    content: `

<div class="case-study">

<span class="case-study-badge">${icon('alert-triangle', {size:16})} Real Incident — September 2022</span>

<p>
Attackers bought a contractor's VPN password off the dark web and used it to try logging into Uber's systems. Each attempt triggered a multi-factor authentication push notification on the contractor's phone &mdash; over and over, a tactic known as MFA fatigue.
</p>

<p>
After the contractor kept declining, the attacker messaged them on WhatsApp posing as Uber IT support, asking them to approve the prompt to make it stop. The contractor did, and the attacker was in &mdash; eventually gaining access to internal tools and posting messages on the company's Slack.
</p>

<div class="note">
<b>Lessons Learned</b>
<ul class="check-list">

<li>${icon('check-circle', {size:16})} Never approve an MFA prompt you didn't personally trigger, no matter how many times it repeats.</li>

<li>${icon('check-circle', {size:16})} Report repeated, unexpected authentication requests to security right away.</li>

<li>${icon('check-circle', {size:16})} Where possible, use phishing-resistant MFA (like hardware security keys) instead of simple push approvals.</li>

</ul>
</div>

</div>

`,
  },
];
