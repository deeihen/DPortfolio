<template>
  <section id="practice" class="practice wrap">
    <div class="section-head" data-reveal>
      <span class="prompt">&gt;</span><h2>skills</h2>
    </div>

    <div class="practice__grid">
      <ul class="practice__list" role="tablist" aria-label="Skills">
        <li v-for="(s, i) in skills" :key="s.name" data-reveal :style="{ '--i': i }">
          <p v-if="i === 0 || skills[i - 1].group !== s.group" class="group mono">// {{ s.group }}</p>
          <button
            class="row"
            role="tab"
            :aria-selected="i === active"
            aria-controls="practice-artifact"
            :class="{ on: i === active }"
            @mouseenter="active = i"
            @focus="active = i"
            @click="active = i"
          >
            <span class="row__name">{{ s.name }}</span>
            <span class="row__tool mono">{{ s.tools }}</span>
          </button>
        </li>
      </ul>

      <div id="practice-artifact" class="panel practice__artifact" role="tabpanel" data-reveal style="--i: 2">
        <div class="panel__bar"><span>{{ current.file }}</span><span>{{ current.tools }}</span></div>
        <p class="artifact__desc">{{ current.desc }}</p>
        <Transition name="swap" mode="out-in">
          <pre :key="active"><code>{{ current.code }}</code></pre>
        </Transition>
      </div>
    </div>
  </section>
</template>

<script setup>
const skills = [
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

const active = ref(0)
const current = computed(() => skills[active.value] ?? skills[0])
</script>

<style scoped>
.practice { padding-block: var(--section); }
.practice__grid {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: var(--gap) calc(var(--gap) * 2);
  align-items: start;
}

.practice__list { list-style: none; }
.group { padding: 1.4rem 0.9rem 0.5rem; font-size: 13px; color: var(--ok); }
li:first-child .group { padding-top: 0; }
.row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  width: 100%;
  min-height: 56px;
  padding: 0.6rem 0.9rem;
  border-bottom: 1px solid var(--line);
  text-align: left;
  color: var(--muted);
  transition: color 0.2s, background-color 0.2s;
}
.row:hover { color: var(--ink); }
.row.on { color: var(--ink); background: var(--panel); box-shadow: inset 2px 0 var(--ok); }
.row__name { font-size: var(--step-lead); }
.row__tool { font-size: 13px; color: var(--muted); text-align: right; }

.practice__artifact { position: sticky; top: 76px; }
.artifact__desc { padding: 0.9rem; font-size: var(--step-body); border-bottom: 1px solid var(--line); }
pre {
  padding: 0.9rem;
  min-height: 15em;
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.6;
  color: var(--ok);
}
pre code { font-family: inherit; }

.practice__artifact { perspective: 900px; }
.swap-enter-active { transition: opacity 0.22s var(--ease), transform 0.22s var(--ease); }
.swap-leave-active { transition: opacity 0.12s ease-out, transform 0.12s ease-out; }
.swap-enter-from { opacity: 0; transform: rotateX(-14deg) translateY(10px); transform-origin: 50% 0; }
.swap-leave-to { opacity: 0; transform: rotateX(6deg); transform-origin: 50% 100%; }
@media (prefers-reduced-motion: reduce) {
  .swap-enter-from, .swap-leave-to { transform: none; }
}

@media (max-width: 900px) {
  .practice__grid { grid-template-columns: minmax(0, 1fr); }
  .practice__artifact { position: static; }
}
</style>
