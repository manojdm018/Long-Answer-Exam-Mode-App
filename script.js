const longQuestions = [
{
question: "1. Explain the architecture and features of UNIX Operating System.",
keywords: ["Kernel","Shell","File System","Multi-user","Multitasking","Portability","Security"],
modelAnswer: "UNIX architecture consists of Kernel, Shell and File System. Kernel manages memory, CPU and devices. Shell acts as interface between user and kernel. File system follows hierarchical structure. Features include multi-user, multitasking, portability, security and powerful text processing tools."
},
{
question: "2. Elucidate the history and evolution of UNIX and Linux operating systems.",
keywords: ["1969","Bell Labs","Ken Thompson","Dennis Ritchie","1991","Linus Torvalds","Open-source"],
modelAnswer: "UNIX was developed in 1969 at Bell Labs by Ken Thompson and Dennis Ritchie. It was written in C and became popular in universities. Linux was developed in 1991 by Linus Torvalds, inspired by UNIX, and is open-source and widely used."
},
{
question: "3. Compare UNIX and Linux operating systems with suitable examples.",
keywords: ["Proprietary","Open-source","Expensive","Free","Solaris","AIX","Ubuntu","RedHat"],
modelAnswer: "UNIX is proprietary and expensive, used in enterprise systems like Solaris and AIX. Linux is open-source and free, used in servers and desktops such as Ubuntu and RedHat."
},
{
question: "4. Explain the structure of Linux operating system with diagram.",
keywords: ["User","Shell","Kernel","Hardware","Process management","Memory management","Device drivers","File system"],
modelAnswer: "Linux structure includes User, Shell, Kernel and Hardware. Kernel manages process management, memory management, device drivers and file system."
},
{
question: "5. Describe different Linux distributions and their applications.",
keywords: ["Ubuntu","RedHat","Kali","Debian","Servers","Cloud","Development","Cybersecurity"],
modelAnswer: "Linux distributions include Ubuntu, RedHat, Kali Linux and Debian. Applications include servers, cloud computing, software development and cybersecurity."
},
{
question: "6. Demonstrate how to create, remove and manage directories in Linux.",
keywords: ["mkdir","rmdir","rm -r","cd","ls"],
modelAnswer: "Directories can be created using mkdir, removed using rmdir or rm -r, navigated using cd and listed using ls."
},
{
question: "7. Explain file handling commands with suitable examples.",
keywords: ["ls","cp","mv","rm","cat"],
modelAnswer: "File handling commands include ls for listing, cp for copying, mv for renaming/moving, rm for deleting and cat for displaying contents."
},
{
question: "8. Differentiate between absolute path and relative path with examples.",
keywords: ["/","root","current directory","/home/user/file.txt","documents/file.txt"],
modelAnswer: "Absolute path starts from root (/). Relative path starts from current directory. Example absolute: /home/user/file.txt. Relative: documents/file.txt."
},
{
question: "9. Illustrate file permission types in Linux with examples.",
keywords: ["r","w","x","User","Group","Others","rwxr-xr--"],
modelAnswer: "Permissions include read (r), write (w), execute (x). Categories are User, Group and Others. Example: rwxr-xr--."
},
{
question: "10. Explain chmod command with symbolic and numeric methods.",
keywords: ["chmod","u+x","r=4","w=2","x=1","755"],
modelAnswer: "chmod changes permissions. Symbolic method uses u, g, o. Numeric method uses r=4, w=2, x=1. Example: chmod 755 file."
},
{
question: "11. Describe file ownership and group management in Linux.",
keywords: ["Owner","Group","ls -l","chown","chgrp"],
modelAnswer: "Each file has owner and group. Ownership viewed using ls -l. Change owner using chown and group using chgrp."
},
{
question: "12. Demonstrate changing file permissions and ownership.",
keywords: ["chmod 755","chmod u+x","chown","chgrp","user:group"],
modelAnswer: "Permissions can be changed using chmod 755 or chmod u+x. Ownership changed using chown user:group file."
},
{
question: "13. Differentiate between hard link and soft link.",
keywords: ["inode","cross file system","ln","ln -s","broken link"],
modelAnswer: "Hard link shares same inode and cannot cross file systems. Soft link has different inode, can cross file systems, and breaks if original deleted."
},
{
question: "14. Create hard and symbolic links and explain behavior.",
keywords: ["ln file1 file2","ln -s file1 file2","shortcut","same data"],
modelAnswer: "Hard link created using ln file1 file2 shares same data. Symbolic link created using ln -s acts as shortcut and breaks if original deleted."
},
{
question: "15. Explain Linux file system hierarchy structure.",
keywords: ["/","/home","/bin","/etc","/var","/usr"],
modelAnswer: "Linux follows hierarchical structure starting from /. Important directories include /home, /bin, /etc, /var and /usr."
},
{
question: "16. Demonstrate basic file commands ls, cp, mv, rm.",
keywords: ["ls","cp","mv","rm"],
modelAnswer: "ls lists files, cp copies, mv renames/moves, rm deletes files."
},
{
question: "17. Compare various Linux shells and their features.",
keywords: ["Bash","csh","ksh","zsh","scripting"],
modelAnswer: "Bash is default shell with scripting support. C shell has C-like syntax. Korn shell supports advanced scripting. Zsh has enhanced features."
},
{
question: "18. Explain different types of shells in Linux.",
keywords: ["sh","bash","csh","ksh","zsh"],
modelAnswer: "Common shells include sh, bash, csh, ksh and zsh. Each interprets commands differently."
},
{
question: "19. Illustrate shell environment variables with examples.",
keywords: ["printenv","$HOME","$PATH","$USER","echo"],
modelAnswer: "Environment variables store system info. Viewed using printenv. Examples include $HOME, $PATH, $USER."
},
{
question: "20. Elucidate advantages of open-source operating systems like Linux.",
keywords: ["Free","Secure","Stable","Customizable","Community support"],
modelAnswer: "Linux is free, secure, stable, customizable and supported by community. Widely used in servers and cloud."
},
{
question: "21. Explain process management in Linux.",
keywords: ["Process","PID","ps","top","kill","Foreground","Background"],
modelAnswer: "A process is a program in execution. Each process has a unique PID. Commands like ps and top display running processes. kill is used to terminate a process. Processes can run in foreground or background."
},
{
question: "22. Describe memory management in Linux.",
keywords: ["RAM","Virtual memory","Swap","Paging","Kernel"],
modelAnswer: "Linux manages memory using RAM and virtual memory. Swap space is used when RAM is full. Paging helps manage memory efficiently. Kernel controls memory allocation."
},
{
question: "23. Explain device management in Linux.",
keywords: ["/dev","Device drivers","Kernel","Block devices","Character devices"],
modelAnswer: "Linux manages hardware devices through device drivers. Devices are represented as files in /dev. They are categorized as block devices and character devices."
},
{
question: "24. Describe Linux boot process.",
keywords: ["BIOS","Bootloader","GRUB","Kernel","init","Systemd"],
modelAnswer: "Boot process starts with BIOS, loads bootloader like GRUB, then loads kernel. Kernel initializes hardware and starts init or systemd to manage services."
},
{
question: "25. Explain the concept of multitasking in Linux.",
keywords: ["Concurrent execution","Scheduling","Time-sharing","CPU"],
modelAnswer: "Multitasking allows multiple processes to run concurrently. CPU scheduling and time-sharing enable efficient task switching."
},
{
question: "26. Explain multi-user feature of Linux.",
keywords: ["Multiple users","Permissions","Security","Login sessions"],
modelAnswer: "Linux supports multiple users simultaneously. Each user has login credentials. Permissions ensure security and controlled access."
},
{
question: "27. Describe Linux security features.",
keywords: ["Authentication","File permissions","Ownership","Firewall","Encryption"],
modelAnswer: "Linux security includes authentication, file permissions, ownership control, firewall protection and encryption mechanisms."
},
{
question: "28. Explain the concept of shell scripting.",
keywords: ["Script file","Bash","Automation","Commands","Execution"],
modelAnswer: "Shell scripting involves writing commands in a script file to automate tasks. Bash is commonly used. Scripts improve efficiency."
},
{
question: "29. Demonstrate basic shell scripting with example.",
keywords: ["#!/bin/bash","echo","Variables","Execution permission"],
modelAnswer: "A basic script starts with #!/bin/bash. Example: echo 'Hello'. Variables can be used and execution permission is set using chmod +x script.sh."
},
{
question: "30. Explain advantages of Linux in modern computing.",
keywords: ["Open-source","Servers","Cloud","Stability","Customization"],
modelAnswer: "Linux is open-source, stable, secure and widely used in servers and cloud computing. It offers customization and strong community support."
},
{
question: "31. Explain the concept of filters in Linux.",
keywords: ["stdin","stdout","pipes","head","tail","grep","sort"],
modelAnswer: "Filters take input from stdin and give output to stdout. Used for text processing and can be combined using pipes."
},
{
question: "32. Demonstrate usage of head and tail commands.",
keywords: ["head","tail","-n","-f"],
modelAnswer: "head displays first lines. tail displays last lines. head -n 5 shows specific lines. tail -f follows updates."
},
{
question: "33. Illustrate use of cut command.",
keywords: ["cut","-d","-f","-c","/etc/passwd"],
modelAnswer: "cut extracts columns using delimiter with -d and field number -f."
},
{
question: "34. Explain paste command.",
keywords: ["paste","-d","merge","line-by-line"],
modelAnswer: "paste merges files line by line. Delimiter specified using -d."
},
{
question: "35. Demonstrate sorting using sort command.",
keywords: ["sort","-r","-n"],
modelAnswer: "sort arranges text alphabetically. -r for reverse. -n for numeric."
},
{
question: "36. Explain uniq command.",
keywords: ["uniq","sort | uniq","-c","duplicates"],
modelAnswer: "uniq removes adjacent duplicates. Often combined with sort."
},
{
question: "37. Demonstrate tr command.",
keywords: ["tr","a-z","A-Z","-d"],
modelAnswer: "tr translates characters. Can convert lowercase to uppercase or delete characters."
},
{
question: "38. Differentiate basic and extended regular expressions.",
keywords: ["grep","grep -E","+","?","|","{}"],
modelAnswer: "Basic RE used with grep. Extended RE with grep -E supports + ? | {}."
},
{
question: "39. Explain syntax and working of grep.",
keywords: ["grep pattern filename","-i","-n","-v"],
modelAnswer: "grep searches patterns. -i ignore case, -n show line number, -v invert match."
},
{
question: "40. Demonstrate pattern searching using grep.",
keywords: ["grep -i","grep -n","*.c"],
modelAnswer: "grep -i for case-insensitive search, -n for line numbers, can search multiple files."
},
{
question: "41. Explain regular expression symbols.",
keywords: ["^","$",".","*","[]"],
modelAnswer: "^ start of line, $ end, . any character, * zero or more, [] range."
},
{
question: "42. Explain sed stream editor.",
keywords: ["sed","search and replace","delete","insert"],
modelAnswer: "sed is stream editor for non-interactive editing like replace, delete, insert."
},
{
question: "43. Demonstrate text substitution using sed.",
keywords: ["s/old/new/","-i","g"],
modelAnswer: "sed 's/old/new/' replaces first occurrence. g for global. -i for permanent."
},
{
question: "44. Elucidate advanced editing using sed.",
keywords: ["2d","2i","2a"],
modelAnswer: "2d deletes line 2. 2i inserts before line 2. 2a appends after line 2."
},
{
question: "45. Explain features of awk.",
keywords: ["pattern scanning","fields","arithmetic","report generation"],
modelAnswer: "awk processes text column-wise, supports arithmetic and pattern matching."
},
{
question: "46. Demonstrate simple awk filtering.",
keywords: ["print $1","$2 > 100","-F"],
modelAnswer: "awk '{print $1}' prints first column. -F sets delimiter."
},
{
question: "47. Compare grep, sed and awk.",
keywords: ["search","edit","column-wise","replace","arithmetic"],
modelAnswer: "grep searches text, sed edits text, awk processes text column-wise."
},
{
question: "48. Write commands using multiple filters.",
keywords: ["|","grep","sort","uniq"],
modelAnswer: "cat file | grep pattern | sort | uniq uses pipeline to filter data."
},
{
question: "49. Explain working of pipelines.",
keywords: ["|","output","input"],
modelAnswer: "Pipeline connects output of one command to input of another."
},
{
question: "50. Demonstrate combining commands using pipes.",
keywords: ["ps aux","grep root","wc -l"],
modelAnswer: "ps aux | grep root filters processes. cat file | wc -l counts lines."
},
{
question: "51. Explain field separation in awk.",
keywords: ["-F","delimiter","$1","$2"],
modelAnswer: "awk splits text into fields using delimiter. -F sets custom delimiter."
},
{
question: "52. Illustrate pattern matching using regular expressions.",
keywords: ["^A",".txt$"],
modelAnswer: "grep '^A' matches start. grep '.txt$' matches end."
},
{
question: "53. Elucidate advantages of text processing tools.",
keywords: ["Automation","Large data","Scripting","Pattern matching"],
modelAnswer: "Text tools enable automation, handle large data and powerful pattern matching."
},
{
question: "54. Evaluate efficiency of grep over manual searching.",
keywords: ["Faster","Multiple files","Case-insensitive","Large files"],
modelAnswer: "grep is faster, supports pattern matching and works with large files."
},
{
question: "55. Write command sequences to process structured files.",
keywords: ["awk","sort","uniq"],
modelAnswer: "cat data.txt | awk -F ',' '{print $2}' | sort | uniq extracts and processes structured data."
},
{
question: "56. Examine differences between cut and awk.",
keywords: ["Simple extraction","Advanced processing","Flexible delimiter","Arithmetic"],
modelAnswer: "cut performs simple extraction. awk supports advanced processing and arithmetic."
},
{
question: "57. Explain sorting and merging using paste and sort.",
keywords: ["paste","sort"],
modelAnswer: "paste merges files. sort arranges data alphabetically."
},
{
question: "58. Demonstrate wc command.",
keywords: ["wc","-l","-w","-c"],
modelAnswer: "wc counts lines, words and characters. -l lines, -w words, -c characters."
},
{
question: "59. Elucidate error handling in text processing.",
keywords: ["2>","/dev/null","echo $?"],
modelAnswer: "Errors redirected using 2>. Suppressed using 2>/dev/null. Exit status checked with echo $?."
},
{
question: "60. Evaluate importance of regular expressions.",
keywords: ["Pattern matching","Automation","grep","sed","awk"],
modelAnswer: "Regular expressions enable powerful pattern matching and are used in grep, sed and awk."
}
];

const STORAGE_KEY = "longAnswerExamResultsV1";
const MODE_EXAM = "exam";
const MODE_PRACTICE = "practice";
const QUESTION_SECONDS = 600;

let currentQuestionIndex = 0;
let mode = MODE_EXAM;
let timerInterval = null;
let remainingSeconds = QUESTION_SECONDS;
let hasSubmitted = false;

const questionCountEl = document.getElementById("questionCount");
const questionTextEl = document.getElementById("questionText");
const answerInputEl = document.getElementById("answerInput");
const timerEl = document.getElementById("timer");
const submitBtn = document.getElementById("submitBtn");
const nextBtn = document.getElementById("nextBtn");
const resetBtn = document.getElementById("resetBtn");
const feedbackPanel = document.getElementById("feedbackPanel");
const scoreTextEl = document.getElementById("scoreText");
const missingKeywordsEl = document.getElementById("missingKeywords");
const modelAnswerEl = document.getElementById("modelAnswer");
const resultsSummaryEl = document.getElementById("resultsSummary");
const recentResultsEl = document.getElementById("recentResults");
const weakQuestionsEl = document.getElementById("weakQuestions");
const examModeBtn = document.getElementById("examModeBtn");
const practiceModeBtn = document.getElementById("practiceModeBtn");

function loadQuestion() {
  const q = longQuestions[currentQuestionIndex];
  questionCountEl.textContent = `Question ${currentQuestionIndex + 1} of ${longQuestions.length}`;
  questionTextEl.textContent = q.question;
  answerInputEl.value = "";
  hasSubmitted = false;
  nextBtn.disabled = true;
  submitBtn.disabled = false;
  feedbackPanel.classList.add("hidden");

  if (mode === MODE_EXAM) {
    startTimer();
  } else {
    clearTimer();
    timerEl.textContent = "Practice";
  }
}

function formatTime(seconds) {
  const min = String(Math.floor(seconds / 60)).padStart(2, "0");
  const sec = String(seconds % 60).padStart(2, "0");
  return `${min}:${sec}`;
}

function startTimer() {
  clearTimer();
  remainingSeconds = QUESTION_SECONDS;
  timerEl.textContent = formatTime(remainingSeconds);

  timerInterval = setInterval(() => {
    remainingSeconds -= 1;
    timerEl.textContent = formatTime(Math.max(remainingSeconds, 0));

    if (remainingSeconds <= 0) {
      clearTimer();
      if (!hasSubmitted) {
        submitAnswer(true);
      }
    }
  }, 1000);
}

function clearTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function evaluateAnswer(answer, question) {
  const normalizedAnswer = answer.toLowerCase();
  const matchedKeywords = question.keywords.filter((kw) =>
    normalizedAnswer.includes(kw.toLowerCase())
  );
  const missingKeywords = question.keywords.filter(
    (kw) => !matchedKeywords.includes(kw)
  );
  const score = Math.round((matchedKeywords.length / question.keywords.length) * 10);

  return {
    matchedKeywords,
    missingKeywords,
    score,
  };
}

function renderMissingKeywords(missingKeywords) {
  missingKeywordsEl.innerHTML = "";

  if (missingKeywords.length === 0) {
    missingKeywordsEl.innerHTML = "<span class='muted'>No missing keywords. Great job!</span>";
    return;
  }

  missingKeywords.forEach((kw) => {
    const chip = document.createElement("span");
    chip.className = "keyword-chip";
    chip.textContent = kw;
    missingKeywordsEl.appendChild(chip);
  });
}

function saveResult(entry) {
  const results = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  results.push(entry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
}

function getResults() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

function renderResults() {
  const results = getResults();

  if (results.length === 0) {
    resultsSummaryEl.textContent = "No attempts recorded yet.";
    recentResultsEl.innerHTML = "";
    weakQuestionsEl.innerHTML = "<li class='muted'>No weak questions yet.</li>";
    return;
  }

  const average = (
    results.reduce((sum, r) => sum + r.score, 0) / results.length
  ).toFixed(2);
  resultsSummaryEl.textContent = `Total attempts: ${results.length} | Average score: ${average}/10`;

  const recent = [...results].slice(-10).reverse();
  recentResultsEl.innerHTML = recent
    .map(
      (r) =>
        `<li><strong>${r.questionId}.</strong> ${r.mode.toUpperCase()} | Score: ${r.score}/10 | Missing: ${r.missingKeywords.join(", ") || "None"} | ${new Date(r.timestamp).toLocaleString()}</li>`
    )
    .join("");

  const weakMap = new Map();
  results
    .filter((r) => r.score < 6)
    .forEach((r) => {
      if (!weakMap.has(r.questionId) || weakMap.get(r.questionId).score > r.score) {
        weakMap.set(r.questionId, r);
      }
    });

  if (weakMap.size === 0) {
    weakQuestionsEl.innerHTML = "<li class='muted'>No weak questions yet.</li>";
  } else {
    weakQuestionsEl.innerHTML = [...weakMap.values()]
      .sort((a, b) => a.questionId - b.questionId)
      .map(
        (r) =>
          `<li>Q${r.questionId}: ${longQuestions[r.questionId - 1].question.replace(/^\d+\.\s*/, "")} (lowest score: ${r.score}/10)</li>`
      )
      .join("");
  }
}

function submitAnswer(autoSubmitted = false) {
  if (hasSubmitted) {
    return;
  }

  const answer = answerInputEl.value.trim();

  if (!answer && !autoSubmitted) {
    alert("Please write an answer before submitting.");
    return;
  }

  const question = longQuestions[currentQuestionIndex];
  const evaluation = evaluateAnswer(answer, question);

  hasSubmitted = true;
  clearTimer();
  submitBtn.disabled = true;
  nextBtn.disabled = false;

  scoreTextEl.textContent = `Estimated Marks: ${evaluation.score}/10 ${autoSubmitted ? "(Auto-submitted: Time up)" : ""}`;
  renderMissingKeywords(evaluation.missingKeywords);
  modelAnswerEl.textContent = question.modelAnswer;
  feedbackPanel.classList.remove("hidden");

  saveResult({
    questionId: currentQuestionIndex + 1,
    mode,
    score: evaluation.score,
    missingKeywords: evaluation.missingKeywords,
    matchedKeywords: evaluation.matchedKeywords,
    answer,
    timestamp: new Date().toISOString(),
  });

  renderResults();
}

function goToNextQuestion() {
  currentQuestionIndex = (currentQuestionIndex + 1) % longQuestions.length;
  loadQuestion();
}

function setMode(nextMode) {
  mode = nextMode;
  examModeBtn.classList.toggle("active", mode === MODE_EXAM);
  practiceModeBtn.classList.toggle("active", mode === MODE_PRACTICE);
  loadQuestion();
}

function resetProgress() {
  const confirmed = confirm("This will clear all saved results. Continue?");
  if (!confirmed) {
    return;
  }

  localStorage.removeItem(STORAGE_KEY);
  renderResults();
  alert("Saved progress has been reset.");
}

submitBtn.addEventListener("click", () => submitAnswer(false));
nextBtn.addEventListener("click", goToNextQuestion);
resetBtn.addEventListener("click", resetProgress);
examModeBtn.addEventListener("click", () => setMode(MODE_EXAM));
practiceModeBtn.addEventListener("click", () => setMode(MODE_PRACTICE));

renderResults();
loadQuestion();
