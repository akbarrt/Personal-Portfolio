import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { useMusic } from "@/hooks/useMusic";
import { useTheme } from "@/hooks/useTheme";
import { meow } from "@/lib/meow";

type LineTone = "ok" | "out" | "dim";

type TerminalLine = {
  id: number;
  content: ReactNode;
  tone?: LineTone;
};

const toneClass: Record<LineTone, string> = {
  ok: "text-terminal-ok",
  out: "text-terminal-out",
  dim: "text-terminal-muted",
};

let lineId = 0;
function nextId() {
  lineId += 1;
  return lineId;
}

function Line({ children, tone }: { children: ReactNode; tone?: LineTone }) {
  return (
    <span
      className={`block whitespace-pre-wrap break-words ${tone ? toneClass[tone] : ""}`}
    >
      {children}
    </span>
  );
}

function CmdLink({
  href,
  external,
  children,
}: {
  href: string;
  external?: boolean;
  children: ReactNode;
}) {
  const className =
    "text-terminal-link underline decoration-dashed underline-offset-2 hover:text-terminal-accent";
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={className}>
      {children}
    </Link>
  );
}

const CHIPS = ["help", "ls", "projects", "about", "contact", "neofetch"];

export function Terminal() {
  const navigate = useNavigate();
  const { setTheme } = useTheme();
  const { play, pause, toggle, playing } = useMusic();
  const [lines, setLines] = useState<TerminalLine[]>(() => [
    {
      id: nextId(),
      tone: "dim",
      content: 'Type "help" to see available commands.',
    },
  ]);
  const [input, setInput] = useState("");
  const historyRef = useRef<string[]>([]);
  const historyIndexRef = useRef(-1);
  const screenRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const screen = screenRef.current;
    if (screen) screen.scrollTop = screen.scrollHeight;
  }, [lines]);

  const push = (items: TerminalLine[]) => {
    setLines((current) => [...current, ...items]);
  };

  const textLine = (content: ReactNode, tone?: LineTone): TerminalLine => ({
    id: nextId(),
    content,
    tone,
  });

  const blank = (): TerminalLine => ({ id: nextId(), content: "\u00A0" });

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;

    historyRef.current.push(cmd);
    historyIndexRef.current = historyRef.current.length;

    const echo: TerminalLine = {
      id: nextId(),
      content: (
        <>
          <span className="text-terminal-ok">{"❯ "}</span>
          {cmd}
        </>
      ),
    };

    const parts = cmd.split(/\s+/);
    const name = parts[0].toLowerCase();
    const arg = parts.slice(1).join(" ");
    const out: TerminalLine[] = [echo];

    const commands: Record<string, (arg: string) => void> = {
      help: () => {
        out.push(
          textLine(
            [
              "Available commands:",
              "  ls               list site sections",
              "  open <page>      go to a page (home, about, projects, blogs)",
              "  projects         show my projects",
              "  about            who am I",
              "  contact          how to reach me",
              "  neofetch         system info",
              "  music on|off     control the beats",
              "  theme dark|light switch the desk lamp",
              "  meow             important research",
              "  clear            clear this screen",
            ].join("\n"),
          ),
          textLine('...and yes: "sudo rm -rf *" is a trap.', "dim"),
        );
      },

      ls: () => {
        out.push(
          textLine(
            <>
              <span className="text-terminal-ok">home</span>
              {"  "}
              <span className="text-terminal-ok">about</span>
              {"  "}
              <span className="text-terminal-ok">projects</span>
              {"  "}
              <span className="text-terminal-ok">blogs</span>
              {"\n"}
              {"pet_cursor/  massosa-beats.mp3  "}
              <span className="text-terminal-muted">your_unused_time</span>
            </>,
          ),
          textLine("try: open projects", "dim"),
        );
      },

      open: (value) => {
        const page = value
          .trim()
          .toLowerCase()
          .replace(/\.html$/, "");
        const map: Record<string, string> = {
          home: "/",
          index: "/",
          about: "/about",
          projects: "/projects",
          project: "/projects",
          blogs: "/blogs",
          blog: "/blogs",
        };
        if (!page) {
          out.push(textLine("open what? try: open projects", "out"));
          return;
        }
        const target = map[page];
        if (!target) {
          out.push(textLine(`open: no such page: ${page}`, "out"));
          return;
        }
        out.push(textLine(`Opening ${target} ...`, "ok"));
        window.setTimeout(() => navigate(target), 350);
      },

      projects: () => {
        out.push(
          textLine(
            <>
              {"Projects I've actually shipped:\n"}
              {projects.map((project, index) => (
                <span key={project.slug} className="block">
                  {"  "}
                  {index + 1}. {project.title}
                  {"  "}
                  <CmdLink href={project.repoUrl} external>
                    repo
                  </CmdLink>
                </span>
              ))}
              {"full versions with pretty cards: "}
              <CmdLink href="/projects">/projects</CmdLink>
            </>,
          ),
        );
      },

      about: () => {
        out.push(
          textLine(
            <>
              {profile.name} ({profile.handle}), {profile.location}.{"\n"}
              {profile.headline.trim()}
              {"\n"}
              {"Full story: "}
              <CmdLink href="/about">/about</CmdLink>
            </>,
          ),
        );
      },

      contact: () => {
        out.push(
          textLine(
            <>
              {"email:     "}
              <CmdLink href="mailto:albarnv10@gmail.com" external>
                albarnv10@gmail.com
              </CmdLink>
              {"\n"}
              {"linkedin:  "}
              <CmdLink href={profile.links.linkedin} external>
                in/akbarnoviandi
              </CmdLink>
              {"\n"}
              {"github:    "}
              <CmdLink href={profile.links.github} external>
                github.com/akbarrt
              </CmdLink>
            </>,
          ),
          textLine('or just say "hire me" out loud. the cat will hear you.', "dim"),
        );
      },

      neofetch: () => {
        out.push(
          textLine(
            <>
              <span className="text-terminal-ok">{"   /\\_/\\  "}</span>akbarrt@portfolio
              {"\n"}
              <span className="text-terminal-ok">{"  ( o.o ) "}</span>-----------------
              {"\n"}
              <span className="text-terminal-ok">{"   > ^ <  "}</span>OS: Neko OS 1.0
              (scrapbook edition){"\n"}
              <span className="text-terminal-ok">{"  /|   |\\ "}</span>Shell: nekosh 1.0
              {"\n"}
              <span className="text-terminal-ok">{" (_|   |_)"}</span>DE: sticky notes +
              washi tape{"\n"}
              {"           Music:  massosa (certified banger)\n"}
              {"           Cat:    1 (currently in your cursor)\n"}
              {"           Coffee: \u221E"}
            </>,
          ),
        );
      },

      music: (value) => {
        const action = value.trim().toLowerCase();
        if (action === "on" || action === "play") {
          play();
          out.push(textLine("massosa - beats: ON \uD83C\uDFB5", "ok"));
        } else if (action === "off" || action === "pause") {
          pause();
          out.push(textLine("massosa - beats: OFF", "dim"));
        } else if (action === "toggle" || action === "") {
          toggle();
          out.push(textLine(!playing ? "playing \uD83C\uDFB5" : "paused", "ok"));
        } else {
          out.push(textLine(`music: unknown option '${action}' (on|off|toggle)`, "out"));
        }
      },

      theme: (value) => {
        const action = value.trim().toLowerCase();
        if (action === "dark" || action === "light") {
          setTheme(action);
          out.push(textLine(`desk lamp switched to ${action}`, "ok"));
        } else if (action === "toggle" || action === "") {
          const current = document.documentElement.classList.contains("dark")
            ? "dark"
            : "light";
          const next = current === "dark" ? "light" : "dark";
          setTheme(next);
          out.push(textLine("toggled", "ok"));
        } else {
          out.push(
            textLine(`theme: unknown option '${action}' (dark|light|toggle)`, "out"),
          );
        }
      },

      meow: () => {
        meow();
        out.push(textLine("meow. (you asked for it)", "dim"));
      },

      whoami: () => {
        out.push(
          textLine(
            "akbarrt, junior developer, AI enthusiast, professional cat herder",
            "ok",
          ),
        );
      },

      sudo: (value) => {
        if (/rm\s+-rf/.test(value)) {
          out.push(
            textLine(
              <>
                <span className="text-terminal-out">
                  {"rm: it is dangerous to operate recursively on '/'"}
                </span>
                {"\n"}
                <span className="text-terminal-out">{"rm: cannot remove '*': "}</span>
                <span className="text-terminal-ok">
                  Cat is sitting on it (permission: meow)
                </span>
              </>,
            ),
            textLine("nice try though. the portfolio lives another day.", "dim"),
          );
        } else {
          out.push(
            textLine(
              "akbarrt is not in the sudoers file. This incident has been reported. \uD83D\uDC40",
              "out",
            ),
          );
        }
      },

      cat: (value) => {
        const file = value.trim();
        if (!file) {
          out.push(textLine("cat: missing file operand. try `cat about`", "out"));
        } else if (/^about/.test(file)) {
          commands.about("");
        } else if (/^readme/.test(file)) {
          out.push(
            textLine('README: "Keep the cat. KUCING ADALAH NYAWA PROJECT INI."', "dim"),
          );
        } else if (file === "/dev/null") {
          out.push(blank(), textLine("(nothing. beautiful.)", "dim"));
        } else {
          out.push(textLine(`cat: ${file}: No such file or directory`, "out"));
        }
      },

      rm: () => {
        out.push(
          textLine(
            "rm: permission denied, the cat guards this directory \uD83D\uDC31",
            "out",
          ),
        );
      },

      pwd: () => {
        out.push(textLine("/home/akbarrt/portfolio", "ok"));
      },

      date: () => {
        out.push(textLine(new Date().toString(), "dim"));
      },

      clear: () => {
        setLines([]);
        return;
      },
    };

    if (name === "clear") {
      commands.clear("");
      return;
    }

    const handler = commands[name];
    if (handler) {
      handler(arg);
    } else {
      out.push(textLine(`nekosh: command not found: ${name}. type "help"`, "out"));
    }

    out.push(blank());
    push(out);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const history = historyRef.current;
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (historyIndexRef.current > 0) {
        historyIndexRef.current -= 1;
        setInput(history[historyIndexRef.current] ?? "");
      }
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndexRef.current < history.length - 1) {
        historyIndexRef.current += 1;
        setInput(history[historyIndexRef.current] ?? "");
      } else {
        historyIndexRef.current = history.length;
        setInput("");
      }
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-terminal-border bg-terminal font-mono text-[13px] leading-relaxed text-terminal-text [&_:focus-visible]:outline-terminal-accent">
      <div className="flex items-center gap-2 border-b border-terminal-bar px-4 py-3">
        <span aria-hidden="true" className="size-2.5 rounded-full bg-terminal-dot-red" />
        <span aria-hidden="true" className="size-2.5 rounded-full bg-terminal-accent" />
        <span
          aria-hidden="true"
          className="size-2.5 rounded-full bg-terminal-dot-green"
        />
        <span className="ml-auto text-xs text-terminal-muted">nekosh</span>
      </div>

      <div
        ref={screenRef}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        className="terminal-screen max-h-64 overflow-y-auto px-4 py-4"
      >
        {lines.map((line) => (
          <Line key={line.id} tone={line.tone}>
            {line.content}
          </Line>
        ))}
      </div>

      <form
        className="flex items-center gap-2 border-t border-terminal-bar px-4 py-3"
        onSubmit={(event) => {
          event.preventDefault();
          runCommand(input);
          setInput("");
        }}
      >
        <label htmlFor="terminal-input" className="sr-only">
          Terminal command
        </label>
        <span aria-hidden="true" className="shrink-0 text-terminal-ok">
          akbarrt@portfolio:~$
        </span>
        <input
          ref={inputRef}
          id="terminal-input"
          name="command"
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={onKeyDown}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          className="min-h-11 w-full min-w-0 bg-transparent text-terminal-text outline-none placeholder:text-terminal-muted"
          placeholder="type a command"
        />
      </form>

      <div className="flex flex-wrap gap-2 border-t border-terminal-bar px-4 py-3">
        {CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => {
              runCommand(chip);
              inputRef.current?.focus();
            }}
            className="min-h-11 rounded-full border border-terminal-border px-3 text-xs text-terminal-soft transition-colors hover:border-terminal-link hover:text-terminal-text"
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
}
