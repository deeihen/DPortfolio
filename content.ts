// Every fact the site shows lives here. The contact address is not one of them: see useContact.
export const me = {
  name: 'Mark Dennis Concha',
  short: 'Concha',
  role: 'SOC analyst in training',
  focus: 'Blue team, threat detection, network security',
  status: 'Open to internships',
  school: 'Taguig City University',
  city: 'Taguig City, Metro Manila',
  github: 'https://github.com/deeihen',
  linkedin: 'https://linkedin.com/in/mark-dennis-concha-2ab10a316/',
  facebook: 'https://facebook.com/0xden010e',
  resume: '/mark-dennis-concha-resume.pdf',
  cv: '/mark-dennis-concha-cv.pdf',
}

export const projects = [
  {
    title: 'RescueLink Taguig', year: '2026', role: 'Backend and documentation, team of 4',
    summary: 'Residents reach the Command Center of Taguig by live voice, video or chat. Coordinators triage each call, log the incident, pinpoint its location and dispatch Police, Fire, Medical or DRRMO from one workspace. In production for the city.',
    stack: 'Next.js, React, TypeScript, NestJS, Socket.IO, PostgreSQL, Prisma, Docker, AWS',
    links: [
      { label: 'Live site', href: 'https://rescuelinktaguig.com' },
      { label: 'Code', href: 'https://github.com/emergencyadmincenter/rescue-link-taguig' },
    ],
  },
  {
    title: 'Booklat', year: '2026', role: 'AppBuildersPH Hackathon, team of 3',
    summary: 'Offline oral-reading assessment for Filipino teachers. On-device speech recognition suggests reading marks, and learner audio never leaves the device. Selected as a wildcard to pitch to the judges.',
    stack: 'Local AI, on-device speech recognition',
    links: [{ label: 'Demo post', href: `${me.linkedin}recent-activity/all/` }],
  },
  {
    title: 'Paddock 101', year: '2026', role: 'Solo build',
    summary: 'A scroll-driven 3D guide to Formula 1, built around a 2026 F1 car and a simulated timing-tower race.',
    stack: 'Vite, Three.js, GSAP ScrollTrigger, Lenis',
    links: [
      { label: 'Live site', href: 'https://paddock101.vercel.app' },
      { label: 'Code', href: `${me.github}/Paddock101` },
    ],
  },
  {
    title: '.Js', year: '2026', role: 'Solo build',
    summary: 'A free JavaScript course for complete beginners: 21 short lessons you read, run and check in the browser. No account, and progress stays on your device.',
    stack: 'Next.js, React, Three.js, GSAP',
    links: [
      { label: 'Live site', href: 'https://dotjsv2.vercel.app' },
      { label: 'Code', href: `${me.github}/dotjs` },
    ],
  },
]

export const certs = [
  { name: 'Introduction to Cybersecurity', by: 'Cisco', status: 'Earned' },
  { name: 'Cybersecurity Fundamentals', by: 'IBM SkillsBuild', status: 'Earned' },
  { name: 'Working in a Digital World: Professional Skills', by: 'IBM SkillsBuild', status: 'Earned' },
  { name: 'Certified in Cybersecurity', by: 'ISC2', status: 'Target' },
  { name: 'Security+', by: 'CompTIA', status: 'Target' },
]

export const education = [
  { program: 'BS Computer Science', years: '2023 to 2027 (expected)' },
  { program: 'Senior High School, STEM-PTECH', years: '2021 to 2023' },
]

// [name, icon file in public/icons]
export const tools = [
  { group: 'Security', items: [['Burp Suite', 'burp.svg'], ['Nmap', 'nmap.png'], ['Wireshark', 'wireshark.svg'], ['CyberChef', 'cyberchef.svg']] },
  { group: 'Systems', items: [['Kali Linux', 'kali.svg'], ['Parrot OS', 'parrot.svg'], ['Arch Linux', 'arch.svg']] },
  { group: 'Languages and data', items: [['Python', 'python.svg'], ['Java', 'java.svg'], ['C#', 'csharp.svg'], ['MySQL', 'mysql.svg']] },
  { group: 'Web', items: [['React', 'react.svg'], ['Next.js', 'nextjs.svg']] },
  { group: 'AI tools', items: [['Claude Code', 'claudecode.svg'], ['Codex', 'codex.svg'], ['Antigravity', 'antigravity.svg'], ['Devin', 'devin.svg']] },
]

export const triage = [
  { log: 'sshd: 14x "Failed password for root" from 203.0.113.45\nsshd: "Accepted password for root" from 203.0.113.45', attack: true, why: 'Many failures then a success from one address is a brute force that worked. Kill the session and lock the account.' },
  { log: 'EventID 4624, logon type 2\nuser jdoe on WS-014, Monday 08:02', attack: false, why: 'Someone signed in at their own keyboard at the start of the workday.' },
  { log: 'Parent: WINWORD.EXE\nChild:  powershell.exe -nop -w hidden -enc SQBFAFgA...', attack: true, why: 'A document should not start a hidden, encoded PowerShell.' },
  { log: 'GET /robots.txt 200\nUser-Agent: Googlebot', attack: false, why: 'Crawlers read robots.txt all day. A user agent can be faked, so check the address if it asks for more.' },
  { log: 'EventID 4732, 03:12\nmember added to Administrators by svc_temp', attack: true, why: 'A new administrator in the middle of the night needs a ticket to explain it. ATT&CK T1098.007.' },
]

export const skills = [
  {
    group: 'soc analysis',
    name: 'Network traffic',
    tools: 'Wireshark, tshark',
    file: 'capture.pcap',
    desc: 'Following a conversation packet by packet to see what left the network and where it went.',
    code: `$ tshark -r capture.pcap -Y "http.request" \\
    -T fields -e ip.src -e ip.dst -e http.host -e http.request.uri
10.0.0.23    198.51.100.7   update-check.example   /x.sh
10.0.0.23    198.51.100.7   update-check.example   /beacon?id=7f3a
10.0.0.23    198.51.100.7   update-check.example   /beacon?id=7f3a`,
  },
  {
    group: 'soc analysis',
    name: 'Vulnerability scanning',
    tools: 'Nmap, OpenVAS',
    file: 'nmap_fw01.txt',
    desc: 'Finding the open doors before someone else does, then ranking which to close first.',
    code: `$ nmap -sV -T4 10.0.0.0/24
PORT     STATE SERVICE  VERSION
22/tcp   open  ssh      OpenSSH 8.2p1
80/tcp   open  http     nginx 1.18.0
3389/tcp open  ms-wbt-server
# 3389 exposed on a workstation: first thing to close`,
  },
  {
    group: 'capture the flag',
    name: 'Web exploitation',
    tools: 'Burp Suite',
    file: 'login_bypass.http',
    desc: 'Finding the flaw in a web app: injections, broken auth, exposed endpoints. A classic SQL injection that skips the password check.',
    code: `POST /login HTTP/1.1
Host: chall.local
Content-Type: application/x-www-form-urlencoded

username=admin'--&password=x

# the quote closes the string, -- comments out the password check
# HTTP/1.1 302 Found  Location: /dashboard`,
  },
  {
    group: 'capture the flag',
    name: 'Forensics',
    tools: 'binwalk, exiftool, Wireshark',
    file: 'carve.sh',
    desc: 'Pulling hidden data out of files, captures and images. Here a zip archive is tucked in behind the end of a PNG.',
    code: `$ file evidence.png
evidence.png: PNG image data, 800 x 600
$ binwalk evidence.png
0       PNG image, 800 x 600
48213   Zip archive data, name: flag.txt
$ binwalk -e evidence.png
$ cat _evidence.png.extracted/flag.txt`,
  },
  {
    group: 'capture the flag',
    name: 'Cryptography',
    tools: 'CyberChef, Python',
    file: 'decode.py',
    desc: 'Recognising the encoding or cipher, then peeling the layers off one at a time. Base64 wrapped around ROT13, a common two-step.',
    code: `import base64, codecs

c = "c3ludHtsMGhfajNlM19lMGcxM30="
step1 = base64.b64decode(c).decode()  # synt{l0h_j3e3_e0g13}
print(codecs.decode(step1, "rot13"))  # flag{y0u_w3r3_r0t13}`,
  },
  {
    group: 'capture the flag',
    name: 'OSINT and recon',
    tools: 'Nmap, search operators',
    file: 'recon.txt',
    desc: 'Mapping the target before touching it: open ports, running services, and what is already public about it.',
    code: `$ nmap -sC -sV 10.10.10.5
21/tcp open  ftp   vsftpd 3.0.3  (anonymous login allowed)
80/tcp open  http  Apache 2.4.41
$ ftp 10.10.10.5          # user: anonymous
ftp> get notes.txt        # "dev site moved to /old-backup"

site:chall.local filetype:pdf "internal"`,
  },
]


// the off-duty side
export const offSide = {
  name: 'Denstappen',
  intro: 'Outside the logs I make games in Roblox Studio and tinker with whatever idea will not leave me alone.',
  sheet: [['Class', 'Game dev'], ['Main tool', 'Roblox Studio (Lua)'], ['Side quest', 'Building odd little tools'], ['Spawn point', 'Taguig City']],
  hobbies: [
    { title: 'Formula 1', tag: 'F1 enthusiast', summary: 'I follow Formula 1, enough to build Paddock 101, a 3D guide to the sport.', link: { label: 'Visit Paddock 101', href: 'https://paddock101.vercel.app' } },
    { title: 'Aviation', tag: 'Avgeek', summary: 'I like airplanes.' },
    { title: 'Roblox game dev', tag: 'Game dev', summary: 'I make games in Roblox Studio with Lua.' },
  ],
  // add Steam as ['Steam', 'your name'] to show it
  tags: [['Riot ID', 'blesdrakal#111'], ['STOVE', 'RDYwach'], ['Discord', '0xden010e'], ['Roblox', 'Metztlii03']],
  builds: [
    { title: 'AI progress bar', status: 'In progress', summary: 'Shows how far an AI coding agent is on a task.' },
    { title: 'Sensitivity finder', status: 'Idea', summary: 'AI that tunes mouse sensitivity for each game.' },
  ],
}

// CTF competitions, newest first: [name, date]
export const ctf = [
  { mode: 'Face to face', events: [['Hack4Gov 5', 'December 2026'], ['IT Skills Olympics, UMak', 'November 2026'], ['IT Skills Olympics, UMak', 'November 2025']] },
  { mode: 'Online', events: [['LemonCTF', 'November 2026'], ['PacketCapture CTF', 'October 2026']] },
]
