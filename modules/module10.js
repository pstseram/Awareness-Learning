const module10 = [
  {
    title: "The Public Wi-Fi Trap",

    subtitle: "When Convenience Creates Security Risks",

    content: `

<p>
Public Wi-Fi makes it easy to connect anywhere. Airports, cafes, hotels, and public places provide quick internet access.
</p>

<p>
However, shared networks can expose users to fake hotspots, unauthorized monitoring, and unsafe connections.
</p>


<div class="note">

<b>Learning Objectives</b><br>

• Understand public Wi-Fi security risks<br>
• Recognize fake wireless networks<br>
• Learn safer connection practices<br>
• Protect sensitive information on shared networks

</div>


<div class="cards">


<div class="card">

<h3>${icon('smartphone', {size:18})} You</h3>

<p>
Connecting from a public location.
</p>

</div>


<div class="card">

<h3>${icon('globe', {size:18})} Shared Network</h3>

<p>
Unknown devices may also be connected.
</p>

</div>


<div class="card">

<h3>${icon('target', {size:18})} Attackers</h3>

<p>
May attempt to capture information or create fake connections.
</p>

</div>


</div>

`,
  },

  {
    title: "The Attack Path",

    subtitle: "How Public Wi-Fi Attacks Work",

    content: `

<p>
Attackers often rely on users trusting a network without checking whether it is safe.
</p>


<div class="cards">


<div class="card">

<h3><span class="step-num">1</span> Create The Trap</h3>

<p>
An attacker creates a fake Wi-Fi network with a familiar name.
</p>

</div>


<div class="card">

<h3><span class="step-num">2</span> Attract Users</h3>

<p>
People connect because the network appears convenient or official.
</p>

</div>


<div class="card">

<h3><span class="step-num">3</span> Collect Information</h3>

<p>
The attacker attempts to monitor activity or capture sensitive data.
</p>

</div>


<div class="card">

<h3><span class="step-num">4</span> Exploit Access</h3>

<p>
Collected information may be used for further attacks.
</p>

</div>


</div>


<div class="note">

<b>Key Lesson</b><br>

A familiar Wi-Fi name does not always mean a trusted network.

</div>

`,
  },

  {
    title: "The Fake Hotspot",

    subtitle: "Can You Identify The Real Network?",

    content: `

<p>
You enter a coffee shop and see two available networks.
</p>


<div class="card">

<h3>${icon('wifi', {size:18})} Available Wi-Fi</h3>

<p>
<b>Coffee_Free_WiFi</b>
</p>

<p>
<b>CoffeeShop_Guest</b>
</p>

</div>


<div class="quiz-options">


<button class="option" data-answer="wrong">

Connect to the network with "Free" because it sounds better.

</button>


<button class="option" data-answer="correct">

Ask staff for the official Wi-Fi name before connecting.

</button>


<button class="option" data-answer="wrong">

Choose the network with the strongest signal.

</button>


</div>


<div id="quizFeedback" class="feedback"></div>


<div class="note">

<b>Warning</b><br>

Attackers often use attractive names to make fake networks look legitimate.

</div>

`,
  },

  {
    title: "The Safer Connection Choice",

    subtitle: "Mobile Data vs Public Wi-Fi",

    content: `

<p>
When sensitive information is involved, choosing the safer connection can reduce risk.
</p>


<div class="cards">


<div class="card">

<h3>${icon('smartphone', {size:18})} Mobile Data</h3>

<p>
A personal connection that avoids unknown public users.
</p>

</div>


<div class="card">

<h3>${icon('coffee', {size:18})} Public Wi-Fi</h3>

<p>
Convenient but shared with many unknown devices.
</p>

</div>


<div class="card">

<h3>${icon('check-circle', {size:18})} Smart Decision</h3>

<p>
Choose security over convenience when possible.
</p>

</div>


</div>

`,
  },

  {
    title: "VPN Protection",

    subtitle: "Creating A Safer Connection",

    content: `

<p>
A VPN can help protect your connection by creating a secure tunnel between your device and an approved network.
</p>


<div class="cards">


<div class="card">

<h3>${icon('lock', {size:18})} Company VPN</h3>

<p>
Use your organization's approved VPN for work activities.
</p>

</div>


<div class="card">

<h3>${icon('alert-triangle', {size:18})} Unknown VPN</h3>

<p>
Free or untrusted VPN services may create additional risks.
</p>

</div>


<div class="card">

<h3>${icon('building', {size:18})} IT Guidance</h3>

<p>
Follow security recommendations from your organization.
</p>

</div>


</div>


<div class="note">

<b>Remember</b><br>

Security tools are effective only when they are trusted and properly configured.

</div>

`,
  },

  {
    title: "Device Protection Check",

    subtitle: "Before Connecting To Public Networks",

    content: `

<p>
Your device settings play an important role when using shared networks.
</p>


<div class="cards">


<div class="card">

<h3>${icon('shield', {size:18})} Firewall</h3>

<p>
Keep firewall protection enabled.
</p>

</div>


<div class="card">

<h3>${icon('refresh', {size:18})} Updates</h3>

<p>
Install operating system and application updates.
</p>

</div>


<div class="card">

<h3>${icon('lock', {size:18})} Secure Websites</h3>

<p>
Use HTTPS websites for safer communication.
</p>

</div>


</div>

`,
  },

  {
    title: "Public Wi-Fi Challenge",

    subtitle: "Would You Access This Account?",

    content: `

<p>
You are connected to free airport Wi-Fi and need to check your online banking account.
</p>


<div class="quiz-options">


<button class="option" data-answer="wrong">

Login immediately because the Wi-Fi is provided at the airport.

</button>


<button class="option" data-answer="correct">

Wait until you are on a trusted connection.

</button>


<button class="option" data-answer="wrong">

Enter details because the network has a password.

</button>


</div>


<div id="quizFeedback" class="feedback"></div>

`,
  },

  {
    title: "Forget The Network",

    subtitle: "Prevent Automatic Reconnection",

    content: `

<p>
Many devices remember Wi-Fi networks and automatically reconnect when they appear again.
</p>


<div class="cards">


<div class="card">

<h3>${icon('wifi', {size:18})} Auto-Connect Risk</h3>

<p>
Your device may connect without checking whether the network is safe.
</p>

</div>


<div class="card">

<h3>${icon('trash', {size:18})} Remove Saved Networks</h3>

<p>
Delete public Wi-Fi connections after use.
</p>

</div>


<div class="card">

<h3>${icon('check-circle', {size:18})} Stay In Control</h3>

<p>
Connect only when you intentionally choose the network.
</p>

</div>


</div>

`,
  },

  {
    title: "Final Challenge",

    subtitle: "The Travel Connection Test",

    content: `

<p>
You are traveling and need access to company documents. A free Wi-Fi network is available and your company VPN is installed.
</p>


<div class="quiz-options">


<button class="option" data-answer="wrong">

Connect immediately and access files without protection.

</button>


<button class="option" data-answer="correct">

Verify the network and use the approved VPN.

</button>


<button class="option" data-answer="wrong">

Install a random free VPN from the internet.

</button>


</div>


<div id="quizFeedback" class="feedback"></div>

`,
  },

  {
    title: "The Secure Connection Habit",

    subtitle: "Convenience Requires Awareness",

    content: `

<p>
Public Wi-Fi provides easy access, but every connection creates a security decision.
</p>

<p>
Attackers rely on trust and convenience. Safe connection habits help protect your information wherever you work.
</p>


<div class="cards">


<div class="card">

<h3>${icon('wifi', {size:18})} Verify</h3>

<p>
Confirm network names before connecting and avoid unknown hotspots.
</p>

</div>


<div class="card">

<h3>${icon('lock', {size:18})} Protect</h3>

<p>
Use approved VPN solutions, secure websites, and updated devices.
</p>

</div>


<div class="card">

<h3>${icon('brain', {size:18})} Choose</h3>

<p>
Select safer connections when accessing sensitive information.
</p>

</div>


</div>


<div class="note">

<b>Final Thought</b><br>

A free connection is not always a safe connection. Verification protects your digital journey.

</div>


`,
  },
  {
    title: "Real-World Case Study",

    subtitle: "The Free Wi-Fi That Wasn't Free",

    content: `

<div class="case-study">

<span class="case-study-badge">${icon('alert-triangle', {size:16})} Documented Attack Pattern</span>

<p>
Security researchers and law-enforcement agencies have repeatedly documented "evil twin" Wi-Fi scams: criminals set up hotspots in airports, cafes, and hotels with trustworthy-sounding names like "Free Airport WiFi."
</p>

<p>
Travelers who connect can have their traffic intercepted or be redirected to fake login pages designed to steal credentials or payment details &mdash; all without ever realizing the network wasn't the real one.
</p>

<div class="note">
<b>Lessons Learned</b>
<ul class="check-list">

<li>${icon('check-circle', {size:16})} Always confirm the exact network name with staff before connecting to public Wi-Fi.</li>

<li>${icon('check-circle', {size:16})} Avoid logging into sensitive accounts or entering payment details on public networks.</li>

<li>${icon('check-circle', {size:16})} Use a VPN on public Wi-Fi, and prefer your phone's mobile data for anything sensitive.</li>

</ul>
</div>

</div>

`,
  },
];
