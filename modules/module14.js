const module14 = [
  {
    title: "The More I Know About You",

    subtitle: "The Easier It Is To Fool You",

    content: `

<p>
Spear phishing is different from normal phishing because attackers research their targets before sending a message.
</p>

<p>
The attacker collects small details about your life and combines them to create a convincing story.
</p>


<div class="cards">


<div class="card">

<h3>${icon('briefcase', {size:18})} LinkedIn</h3>

<p>
Job roles, responsibilities, and professional relationships.
</p>

</div>


<div class="card">

<h3>${icon('star', {size:18})} Reviews</h3>

<p>
Customer names, projects, and business connections.
</p>

</div>


<div class="card">

<h3>${icon('smartphone', {size:18})} Facebook</h3>

<p>
Personal interests, locations, and life events.
</p>

</div>


</div>


<div class="note">

<b>Key Lesson</b><br>

Personalization is what makes spear phishing convincing.

</div>

`,
  },

  {
    title: "The Intelligence Gathering Path",

    subtitle: "How Attackers Build A Profile",

    content: `

<p>
Before creating a phishing email, attackers often collect information from publicly available sources.
</p>


<div class="cards">


<div class="card">

<h3><span class="step-num">1</span> LinkedIn</h3>

<p>
Attackers learn your job role, company, and responsibilities.
</p>

</div>


<div class="card">

<h3><span class="step-num">2</span> Customer Information</h3>

<p>
Reviews and testimonials reveal business relationships.
</p>

</div>


<div class="card">

<h3><span class="step-num">3</span> Social Media</h3>

<p>
Personal posts reveal interests, travel, and activities.
</p>

</div>


<div class="card">

<h3><span class="step-num">4</span> Crafted Email</h3>

<p>
All collected information becomes a believable story.
</p>

</div>


</div>


<div class="note">

<b>Remember</b><br>

Small public details become powerful when combined.

</div>

`,
  },

  {
    title: "Customer Email Simulator",

    subtitle: "Can You Spot The Attack?",

    content: `

<p>
You receive an email from a customer requesting you to review a purchase order.
</p>


<div class="card">


<h3>${icon('mail', {size:18})} Email Preview</h3>


<p>
<b>From:</b> David Whitfield
</p>


<p>
<b>Email:</b><br>

<span style="color:#ef4444;font-weight:bold;">
d.whitfield@northfield-supply.co
</span>

</p>


<p>
Hi, I am heading out to Sydney Friday. Can you please review and sign the attached purchase order before then?
</p>


<p>
<b>Attachment:</b><br>

<span style="color:#ef4444;font-weight:bold;">
PO_44521_signed.pdf.exe
</span>

</p>


</div>


<div class="cards">


<div class="card">

<h3>${icon('globe', {size:18})} Look-alike Domain</h3>

<p>
northfield-supply.co may look similar to a trusted company domain.
</p>

</div>


<div class="card">

<h3>${icon('briefcase', {size:18})} Personal Detail</h3>

<p>
Real information can still be used inside a fake message.
</p>

</div>


<div class="card">

<h3>${icon('paperclip', {size:18})} Attachment</h3>

<p>
A file ending in .pdf.exe is not a normal document.
</p>

</div>


</div>


<div class="note">

<b>Security Rule</b><br>

A realistic story does not prove a message is real.

</div>

`,
  },

  {
    title: "The OSINT Reveal",

    subtitle: "How Did The Attacker Know?",

    content: `

<p>
The attacker did not need to break into an account.
</p>

<p>
They discovered information from public sources and used it to make the email believable.
</p>


<div class="cards">


<div class="card">

<h3>${icon('camera', {size:18})} Public Profile</h3>

<p>
Travel information revealed the Sydney trip.
</p>

</div>


<div class="card">

<h3>${icon('building', {size:18})} Business Information</h3>

<p>
Customer relationships helped create the scenario.
</p>

</div>


<div class="card">

<h3>${icon('mask', {size:18})} Fake Trust</h3>

<p>
Real details were combined into a fake request.
</p>

</div>


</div>


<div class="note">

<b>Key Lesson</b><br>

Public information can become a weapon when used by attackers.

</div>

`,
  },

  {
    title: "Decision Simulator",

    subtitle: "What Should You Do?",

    content: `

<p>
A customer sends a purchase order attachment and asks you to review it urgently.
</p>


<div class="quiz-options">


<button class="option" data-answer="wrong">

Open the file and forward it internally.

</button>


<button class="option" data-answer="correct">

Call the customer using trusted contact information to confirm.

</button>


</div>


<div id="quizFeedback" class="feedback"></div>


<div class="note">

<b>Correct Approach</b><br>

Verify independently. Do not trust urgency or forward suspicious attachments.

</div>


`,
  },

  {
    title: "Build Strong Habits",

    subtitle: "Simple Actions Reduce Risk",

    content: `

<p>
Strong security habits help prevent spear phishing attacks.
</p>


<div class="cards">


<div class="card">

<h3>${icon('search', {size:18})} Check Sender Address</h3>

<p>
Look for suspicious domains and spelling differences.
</p>

<p>
Example:<br>

company-security.co<br>
vs<br>
company.com

</p>

</div>


<div class="card">

<h3>${icon('brain', {size:18})} Notice Emotions</h3>

<p>
Attackers often use:
</p>

<p>
• Stress<br>
• Excitement<br>
• Pressure<br>
• Fear
</p>

</div>


</div>


<div class="note">

<b>Important</b><br>

Checking an address helps, but emotions are often the real delivery mechanism.

</div>

`,
  },

  {
    title: "Knowledge Check",

    subtitle: "Test Your Understanding",

    content: `

<p>
Why do attackers include personal details in spear phishing emails?
</p>


<div class="quiz-options">


<button class="option" data-answer="correct">

To make the message appear more trustworthy.

</button>


<button class="option" data-answer="wrong">

Because personal details make emails automatically safe.

</button>


<button class="option" data-answer="wrong">

Because attackers only target famous people.

</button>


</div>


<br>


<p>
Is checking the email domain enough to stay safe?</p>


<div class="quiz-options">


<button class="option" data-answer="correct">

No. Spoofing and compromised accounts can still happen.

</button>


<button class="option" data-answer="wrong">

Yes. Domains can never be copied.

</button>


<button class="option" data-answer="wrong">

Yes. Any professional-looking email is safe.

</button>


</div>


<br>


<p>
How should purchase order changes be verified?</p>


<div class="quiz-options">


<button class="option" data-answer="correct">

Call using known contact information.

</button>


<button class="option" data-answer="wrong">

Reply to the suspicious email.

</button>


<button class="option" data-answer="wrong">

Forward the attachment for confirmation.

</button>


</div>


`,
  },

  {
    title: "The More They Know",

    subtitle: "The More They Try",

    content: `

<p>
Spear phishing succeeds because attackers combine research, emotion, and believable stories.
</p>


<div class="cards">


<div class="card">

<h3>${icon('eye', {size:18})} Notice Emotion</h3>

<p>
Recognize pressure, urgency, and excitement.
</p>

</div>


<div class="card">

<h3>${icon('pause', {size:18})} Pause</h3>

<p>
Do not let emotions decide your actions.
</p>

</div>


<div class="card">

<h3>${icon('check-circle', {size:18})} Verify</h3>

<p>
Confirm requests through independent channels.
</p>

</div>


</div>


<div class="note">

<b>Final Thought</b><br>

The more they verify about you, the harder attackers try.

The more you verify, the less it matters.

</div>


`,
  },
  {
    title: "Real-World Case Study",

    subtitle: "One Convincing Email, One Massive Breach",

    content: `

<div class="case-study">

<span class="case-study-badge">${icon('alert-triangle', {size:16})} Real Incident — March 2011</span>

<p>
A small group of employees at security firm RSA received an email titled "2011 Recruitment Plan" with an attached spreadsheet. It looked routine and relevant to their work, so one employee opened it.
</p>

<p>
The attachment exploited a software vulnerability to install malware, giving attackers a foothold that was later used to steal information related to RSA's SecurID authentication tokens &mdash; information later linked to attempted attacks against RSA's own customers.
</p>

<div class="note">
<b>Lessons Learned</b>
<ul class="check-list">

<li>${icon('check-circle', {size:16})} Attackers research targets on LinkedIn and company sites to craft believable, relevant-sounding pretexts.</li>

<li>${icon('check-circle', {size:16})} A single click by one employee can expose an entire organization's customers.</li>

<li>${icon('check-circle', {size:16})} Treat unexpected attachments with suspicion, even ones that seem oddly relevant to your work.</li>

</ul>
</div>

</div>

`,
  },
];
