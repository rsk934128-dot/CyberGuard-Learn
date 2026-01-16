import type { ComponentType } from "react";
import { Network, Terminal, Code, Globe, ShieldCheck, Search, Youtube, Lightbulb, Calculator, Users, KeyRound, FileText } from "lucide-react";

export type Resource = {
  label: string;
  url: string;
  icon?: ComponentType<any>;
};

export type Task = {
  title: string;
  description?: string;
  resources?: Resource[];
  code?: string;
};

export type Step = {
  id: string;
  title: string;
  duration: string;
  icon: ComponentType<any>;
  description: string;
  tasks: Task[];
};

const createYoutubeSearchUrl = (query: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
const createGoogleSearchUrl = (query: string) => `https://www.google.com/search?q=${encodeURIComponent(query)}`;

export const roadmapData: Step[] = [
  {
    id: "step-1",
    title: "Networking & Linux Basics",
    duration: "১ম – ২য় মাস",
    icon: Network,
    description: "ইন্টারনেট, নেটওয়ার্ক এবং Linux অপারেটিং সিস্টেম কিভাবে কাজ করে তার বেসিক জ্ঞান অর্জন করা।",
    tasks: [
      {
        title: "Computer Networking কনসেপ্ট বুঝা",
        description: "যা বুঝতে হবে: IP address, MAC address, Router, Switch, Modem, Port (80, 443, 22), LAN, WAN, Internet.",
        resources: [
          { label: "Networking Tutorial", url: createYoutubeSearchUrl("Computer Networking Bangla tutorial"), icon: Youtube },
          { label: "What is IP address?", url: createYoutubeSearchUrl("What is IP address Bangla"), icon: Youtube },
          { label: "What is DNS?", url: createYoutubeSearchUrl("What is DNS Bangla"), icon: Youtube },
          { label: "HTTP vs HTTPS", url: createYoutubeSearchUrl("What is HTTP HTTPS Bangla"), icon: Youtube },
        ],
      },
      {
        title: "Linux বেসিক কমান্ড শিখা",
        description: "আপনার 4GB RAM আছে, তাই VirtualBox + Linux আরামসে চলবে। প্রথমে VirtualBox ও Ubuntu ইনস্টল করুন।",
        resources: [
          { label: "Install VirtualBox", url: createYoutubeSearchUrl("Install VirtualBox Windows Bangla"), icon: Youtube },
          { label: "Install Ubuntu", url: createYoutubeSearchUrl("Install Ubuntu in VirtualBox Bangla"), icon: Youtube },
          { label: "Linux Command Line", url: createYoutubeSearchUrl("Linux command line Bangla"), icon: Youtube },
        ],
        code: `# যে কমান্ডগুলো প্র্যাকটিস করবেন:\nls, cd, pwd\nmkdir, rm, cp, mv\ncat, nano\nsudo, apt update, apt install`
      },
    ],
  },
  {
    id: "step-2",
    title: "Python & Web Basics",
    duration: "৩য় – ৪র্থ মাস",
    icon: Code,
    description: "প্রোগ্রামিং এবং ওয়েব টেকনোলজির ভিত্তি স্থাপন করা, যা ছাড়া সার্ভার, টুল বা অটোমেশন বোঝা কঠিন।",
    tasks: [
      {
        title: "Python Programming শিখা",
        description: "Python Ethical Hacking-এর জন্য খুবই ভালো ভাষা। একটি ভালো বাংলা সিরিজ বেছে নিয়ে শেষ করুন। শিখবেন: variable, data type, if/else, loop, list, function, file read/write.",
        resources: [
          { label: "Python Tutorial", url: createYoutubeSearchUrl("Python Bangla tutorial for beginners"), icon: Youtube },
        ],
        code: `# ছোট এক্সারসাইজ:\n- টেবিল প্রিন্ট\n- ক্যালকুলেটর\n- গেসিং গেম`
      },
      {
        title: "Web Basics (HTML, CSS, JS)",
        description: "Ethical Hacking মানে Web Security শেখা খুব গুরুত্বপূর্ণ। লক্ষ্য: HTML ট্যাগ, CSS স্টাইলিং এবং JavaScript কীভাবে কাজ করে তার বেসিক ধারণা নেওয়া।",
        resources: [
          { label: "HTML Tutorial", url: createYoutubeSearchUrl("HTML Bangla tutorial"), icon: Youtube },
          { label: "CSS Tutorial", url: createYoutubeSearchUrl("CSS Bangla tutorial"), icon: Youtube },
          { label: "JavaScript Basics", url: createYoutubeSearchUrl("JavaScript Bangla basic tutorial"), icon: Youtube },
        ],
      },
    ],
  },
  {
    id: "step-3",
    title: "Security Concepts & Legal Practice",
    duration: "৫ম – ৬ষ্ঠ মাস",
    icon: ShieldCheck,
    description: "এখন থেকে আসল মজা: Security-র জগতে প্রবেশ এবং বৈধভাবে হ্যাকিং অনুশীলন করা।",
    tasks: [
      {
        title: "OWASP Top 10 সম্পর্কে ধারণা নেওয়া",
        description: "Web Application-এর সবচেয়ে সাধারণ ১০টি দুর্বলতা সম্পর্কে জানুন। নামগুলো চিনুন: SQL Injection, Cross-Site Scripting (XSS), CSRF, Broken Authentication ইত্যাদি।",
        resources: [
          { label: "OWASP Top 10", url: createGoogleSearchUrl("OWASP Top 10 Bangla"), icon: Search },
        ],
      },
      {
        title: "PortSwigger Web Security Academy",
        description: "এখানে বিভিন্ন ল্যাবে গেমের মতো হ্যাকিং প্র্যাকটিস করুন। এটি সম্পূর্ণ লিগাল। SQL Injection, XSS এর ল্যাবগুলো দিয়ে শুরু করতে পারেন।",
        resources: [
          { label: "Web Security Academy", url: "https://portswigger.net/web-security", icon: Globe },
        ],
      },
      {
        title: "TryHackMe প্ল্যাটফর্মে অনুশীলন",
        description: "ফ্রি একাউন্ট খুলে “Introduction”, “Pre-Security”, “Web Fundamentals” রুমগুলো দিয়ে শুরু করুন।",
        resources: [
          { label: "TryHackMe", url: "https://tryhackme.com", icon: Globe },
          { label: "Bangla Walkthrough", url: createYoutubeSearchUrl("TryHackMe Bangla walkthrough"), icon: Youtube },
        ],
      },
    ],
  },
  {
    id: "step-4",
    title: "Next Steps & Specialization",
    duration: "৬ মাস পর থেকে",
    icon: Lightbulb,
    description: "বেসিক সম্পন্ন করার পর, এখন প্রফেশনাল লেভেলের দিকে মনোযোগ দেওয়ার সময়।",
    tasks: [
        {
            title: "সার্টিফিকেশন কনসেপ্ট বোঝা",
            description: "ক্যারিয়ার গড়তে চাইলে এই সার্টিফিকেশনগুলোর সিলেবাস ও কনসেপ্টগুলো নিয়ে পড়াশোনা শুরু করতে পারেন।",
            resources: [
                { label: "CompTIA Security+", url: createGoogleSearchUrl("CompTIA Security+ concepts"), icon: Search },
                { label: "CEH Concepts", url: createGoogleSearchUrl("Certified Ethical Hacker concepts"), icon: Search },
                { label: "OSCP Path", url: createGoogleSearchUrl("OSCP learning path"), icon: Search },
            ],
        },
        {
            title: "গভীরভাবে Penetration Testing শেখা",
            description: "বেসিক ধারণা পাকা হলে, এবার আরও অ্যাডভান্সড টুলস এবং টেকনিক যেমন Metasploit, Burp Suite Pro, এবং বিভিন্ন exploit development-এর দিকে মনোযোগ দিন।",
        },
        {
            title: "নৈতিকতা ও আইন মেনে চলা",
            description: "যতই স্কিল বাড়ুক, নিয়ত ঠিক রাখুন। অনুমতি ছাড়া কারো সিস্টেমে প্রবেশ করা থেকে বিরত থাকুন। সাইবার ক্রাইম একটি গুরুতর অপরাধ।",
        }
    ]
  },
  {
    id: "step-5",
    title: "প্রজেক্ট: ছোট Result Calculator",
    duration: "অনুশীলন",
    icon: Calculator,
    description: "একটি ছোট কিন্তু কাজে লাগার মতো প্রজেক্ট, যেখানে আপনি input, list, loop, function – সব একসাথে ব্যবহার করবেন।",
    tasks: [
      {
        title: "সম্পূর্ণ কোড",
        description: "এই কোডটি ৩টা বিষয়ের নাম্বার ইনপুট নেবে, সেগুলোর মোট ও গড় বের করবে, এবং সবশেষে গ্রেডসহ একটি পূর্ণাঙ্গ ফলাফল দেখাবে। নিজে টাইপ করে লেখার চেষ্টা করুন।",
        code: `def get_grade(average):
    if average >= 80:
        return "A+"
    elif average >= 70:
        return "A"
    elif average >= 60:
        return "A-"
    elif average >= 33:
        return "Pass"
    else:
        return "Fail"


def calculate_result():
    print("=== Result Calculator ===")

    # 3 ta subject er marks nile
    bangla = int(input("Bangla number: "))
    english = int(input("English number: "))
    math = int(input("Math number: "))

    # list er moddhe rekhe nichi
    marks = [bangla, english, math]

    # total ber korbo
    total = 0
    for m in marks:
        total = total + m

    # average ber korbo
    average = total / len(marks)

    # grade ber korbo
    grade = get_grade(average)

    # output dekhabo
    print("\\n--- Result ---")
    print("Bangla:", bangla)
    print("English:", english)
    print("Math:", math)
    print("Total:", total)
    print("Average:", average)
    print("Grade:", grade)


# program start
calculate_result()`,
      },
      {
        title: "কী কী শিখলেন এই প্রজেক্টে?",
        description: "১) **function inside function ব্যবহার:** \`get_grade()\` একটি আলাদা ফাংশন যা \`calculate_result()\` এর ভেতর থেকে কল করা হয়েছে।\n২) **list + loop দিয়ে total বের করা:** \`marks\` লিস্টে নম্বরগুলো রেখে একটি \`for\` লুপের মাধ্যমে মোট নম্বর বের করা হয়েছে।\n৩) **Grade logic if/elif/else দিয়ে:** \`average\` নম্বরের উপর ভিত্তি করে \`if/elif/else\` ব্যবহার করে গ্রেড নির্ণয় করা হয়েছে।"
      },
      {
        title: "এখন কী করবেন? (চ্যালেঞ্জ)",
        description: "১) এই পুরো কোডটা আপনার কম্পিউটারের IDLE–এ নিজে লিখুন।\n২) কয়েকবার রান করুন – বিভিন্ন নম্বর দিয়ে (একবার fail, একবার pass, একবার A+)।\n৩) তারপর ছোট পরিবর্তন করে দেখুন, যেমন:\n- ৩টার বদলে ৪টা subject (যেমন: ICT) যোগ করুন।\n- Grade scale একটু নিজের মতো চেঞ্জ করুন।\n- শুরুতে নাম ইনপুট নিয়ে শেষে দেখানো:",
        code: `# নাম যোগ করার জন্য হিন্ট:\nname = input("Student er naam: ")
# পরে output এ:\nprint("Student:", name)`
      }
    ]
  },
  {
    id: "step-6",
    title: "প্রজেক্ট: Advanced Result Calculator",
    duration: "অনুশীলন",
    icon: Users,
    description: "আগের প্রজেক্টের উপর ভিত্তি করে, এবার আমরা এটিকে আরও এক ধাপ এগিয়ে নিয়ে যাবো। একাধিক ছাত্রের রেজাল্ট ইনপুট নেওয়া এবং তাদের জন্য ভিন্ন ভিন্ন মেসেজ দেখানো শিখবো।",
    tasks: [
      {
        title: "Advanced Result Calculator-এর কোড",
        description: "এই কোডটি লুপ ব্যবহার করে একাধিক ছাত্রের নাম ও নম্বর ইনপুট নেবে এবং ফলাফল দেখাবে। 'yes' ছাড়া অন্য কিছু টাইপ করলে প্রোগ্রামটি বন্ধ হয়ে যাবে।",
        code: `def get_grade(average):
    if average >= 80:
        return "A+"
    elif average >= 70:
        return "A"
    elif average >= 60:
        return "A-"
    elif average >= 33:
        return "Pass"
    else:
        return "Fail"

print("=== Advanced Result Calculator ===")
while True:
    name = input("Student's Name: ")
    try:
        bangla = int(input("Bangla mark: "))
        english = int(input("English mark: "))
        math = int(input("Math mark: "))
    except ValueError:
        print("Invalid input. Please enter numbers for marks.\\n")
        continue

    total = bangla + english + math
    average = total / 3
    grade = get_grade(average)

    print("\\n--- Result for " + name + " ---")
    print("Total Marks:", total)
    print("Average:", round(average, 2))
    print("Grade:", grade)

    if grade == "Fail":
        print("Comment: Needs improvement. Don't give up!")
    else:
        print("Comment: Congratulations! Excellent work.")
    
    print("----------------------------")

    another = input("Calculate for another student? (yes/no): ")
    if another.lower() != 'yes':
        break

print("\\nThank you for using the calculator!")`
      },
      {
        title: "এই প্রজেক্টে নতুন কী শিখলেন?",
        description: "১) **`while` লুপ দিয়ে পুনরাবৃত্তি:** প্রোগ্রামটি এখন `while True` লুপের মাধ্যমে চলছে, যার ফলে আপনি যতজন ছাত্রের জন্য ইচ্ছা, ততবার রেজাল্ট হিসাব করতে পারছেন।\n২) **ব্যবহারকারীর ইনপুট দিয়ে লুপ কন্ট্রোল:** `input()` ব্যবহার করে আমরা ইউজারের কাছ থেকে জানছি যে তিনি প্রোগ্রামটি চালিয়ে যেতে চান কি না। `if another.lower() != 'yes': break` লাইনটি দিয়ে আমরা লুপ থেকে বের হয়ে আসছি।\n৩) **শর্ত অনুযায়ী ভিন্ন বার্তা:** `if/else` ব্যবহার করে আমরা ছাত্র পাশ করেছে নাকি ফেল করেছে, তার উপর ভিত্তি করে ভিন্ন ভিন্ন মেসেজ দেখাচ্ছি।\n৪) **Error Handling:** `try...except` ব্লক দিয়ে আমরা নিশ্চিত করছি যে ব্যবহারকারী নম্বরের জায়গায় ভুল ইনপুট দিলে প্রোগ্রাম ক্র্যাশ করবে না। `continue` ব্যবহার করে আমরা বর্তমান ছাত্রের হিসাব বাদ দিয়ে পরের ছাত্রের জন্য আবার ইনপুট নেওয়া শুরু করছি।"
      },
      {
        title: "আপনার জন্য চ্যালেঞ্জ",
        description: "আপনি কি প্রোগ্রামটিকে এমনভাবে পরিবর্তন করতে পারেন যাতে সব ছাত্রের রেজাল্ট একটি লিস্ট-এ `append` হয় এবং প্রোগ্রাম শেষে সবার নাম ও গ্রেড একসাথে একটি সারসংক্ষেপ হিসেবে দেখানো যায়?",
        code: `# Hint for list of results\nall_results = []\n# ... inside loop ...\nstudent_info = {'name': name, 'grade': grade}\nall_results.append(student_info)\n\n# ... after loop ...\nprint("--- Summary ---")\nfor student in all_results:\n    print(f"Name: {student['name']}, Grade: {student['grade']}")`
      }
    ]
  },
  {
    id: "step-7",
    title: "প্রজেক্ট: Password Strength Checker",
    duration: "অনুশীলন",
    icon: KeyRound,
    description: "একটি পাসওয়ার্ড কতটা শক্তিশালী, তা নির্ণয় করার একটি টুল তৈরি করা। এর মাধ্যমে আপনি string, loop, condition এবং boolean logic-এর দারুণ অনুশীলন করতে পারবেন।",
    tasks: [
      {
        title: "Password Strength Checker-এর কোড",
        description: "এই কোডটি ইউজারের কাছ থেকে একটি পাসওয়ার্ড ইনপুট নেবে এবং কিছু শর্তের উপর ভিত্তি করে সেটির শক্তি (Strong, Medium, or Weak) নির্ণয় করবে।",
        code: `def check_password_strength(password):
    length_ok = len(password) >= 8
    has_upper = False
    has_lower = False
    has_digit = False

    for ch in password:
        if ch.isupper():
            has_upper = True
        elif ch.islower():
            has_lower = True
        elif ch.isdigit():
            has_digit = True

    if length_ok and has_upper and has_lower and has_digit:
        return "Strong"
    elif length_ok and (has_upper or has_lower) and has_digit:
        return "Medium"
    else:
        return "Weak"


# main part
print("=== Password Strength Checker ===")
pwd = input("আপনার পাসওয়ার্ডটি লিখুন: ")
strength = check_password_strength(pwd)
print("পাসওয়ার্ডের শক্তি:", strength)`
      },
      {
        title: "এই প্রজেক্টে নতুন কী শিখলেন?",
        description: "১) **Boolean ভেরিয়েবল ব্যবহার:** `has_upper`, `has_lower`, `has_digit` এর মতো `True/False` ভেরিয়েবল ব্যবহার করে কোনো শর্ত পূরণ হয়েছে কি না, তা ট্র্যাক করা।\n২) **String-এর উপর দিয়ে Loop চালানো:** `for char in password:` ব্যবহার করে একটি স্ট্রিংয়ের প্রতিটি অক্ষরকে আলাদাভাবে পরীক্ষা করা।\n৩) **Built-in String Methods:** `.isupper()`, `.islower()`, `.isdigit()` এর মতো পাইথনের চমৎকার কিছু ফাংশন ব্যবহার করে অক্ষরের ধরন বের করা।\n৪) **Combined Logical Conditions:** `and` এবং `or` ব্যবহার করে একাধিক শর্ত মিলিয়ে চূড়ান্ত সিদ্ধান্ত নেওয়া, যা প্রোগ্রামিং-এর একটি কোর কনসেপ্ট।"
      },
      {
        title: "আপনার জন্য চ্যালেঞ্জ",
        description: "১) বর্তমান কোডটি রান করে দেখুন। 'password', 'Password123', 'pass123' ইত্যাদি দিয়ে পরীক্ষা করুন।\n২) আরও একটি নতুন শর্ত যোগ করুন: পাসওয়ার্ডে অন্তত একটি স্পেশাল ক্যারেক্টার (`!@#$%^&*`) থাকতে হবে।\n৩) Strength লেভেল আরও একটি বাড়ান: `Very Strong`। যদি সব শর্ত পূরণ করার পাশাপাশি স্পেশাল ক্যারেক্টারও থাকে, তাহলে `Very Strong` দেখাবে।",
        code: `# Hint for special characters:\nspecial_chars = "!@#$%^&*()"\nhas_special = False\n# ... inside loop ...\nif char in special_chars:\n    has_special = True`
      }
    ]
  },
  {
    id: "step-8",
    title: "প্রজেক্ট: Log Filter Tool",
    duration: "অনুশীলন",
    icon: Search,
    description: "সাইবার সিকিউরিটি অ্যানালিস্টদের একটি কোর কাজ হলো লগ ফাইল বিশ্লেষণ করা। এই প্রজেক্টে আমরা শিখব কিভাবে কোড ব্যবহার করে একটি লগ লিস্ট থেকে নির্দিষ্ট প্যাটার্নের (যেমন: 'ERROR') লাইনগুলো খুঁজে বের করতে হয়।",
    tasks: [
      {
        title: "Log Filter Tool-এর কোড",
        description: "এই কোডটি একটি লগ লিস্ট থেকে শুধুমাত্র 'ERROR' দিয়ে শুরু হওয়া লাইনগুলো ফিল্টার করে দেখাবে। এটি ডেটা থেকে নির্দিষ্ট তথ্য খুঁজে বের করার একটি দারুণ অনুশীলন।",
        code: `def filter_error_logs(logs):
    error_logs = []
    for line in logs:
        if line.startswith("ERROR"):
            error_logs.append(line)
    return error_logs

# কাল্পনিক লগ ডেটা
log_data = [
    "INFO: User 'admin' logged in successfully.",
    "WARNING: Failed login attempt for user 'guest'.",
    "ERROR: Database connection failed.",
    "INFO: System backup completed.",
    "ERROR: User 'root' not found."
]

# ফাংশন কল করে error log খুঁজে বের করা
found_errors = filter_error_logs(log_data)

# ফলাফল প্রিন্ট করা
print("--- Error Logs Found ---")
if found_errors:
    for error in found_errors:
        print(error)
else:
    print("No error logs found.")`
      },
      {
        title: "এই প্রজেক্টে নতুন কী শিখলেন?",
        description: "১) **বাস্তব জগতের সাথে সংযোগ:** সাইবার বিশেষজ্ঞরা ঠিক এভাবেই হাজার হাজার লাইনের লগ থেকে গুরুত্বপূর্ণ তথ্য খুঁজে বের করেন।\n২) **`.startswith()` মেথড:** একটি স্ট্রিং নির্দিষ্ট কোনো শব্দ দিয়ে শুরু হয়েছে কি না, তা পরীক্ষা করার জন্য এটি একটি অত্যন্ত কার্যকরী মেথড।\n৩) **লিস্ট তৈরি ও ডেটা যোগ করা:** একটি খালি লিস্ট (\`error_logs = []\`) তৈরি করে, শর্ত পূরণ হলে \`.append()\` দিয়ে তাতে নতুন আইটেম যোগ করা।\n৪) **শর্তসাপেক্ষে আউটপুট:** \`if found_errors:\` দিয়ে আমরা চেক করছি যে কোনো error পাওয়া গেছে কি না। যদি লিস্টটি খালি না থাকে, তবেই আমরা error গুলো প্রিন্ট করছি, যা একটি ভালো প্রোগ্রামিং অভ্যাস।"
      },
      {
        title: "আপনার জন্য চ্যালেঞ্জ",
        description: "১) বর্তমান কোডটি রান করে দেখুন।\n২) `filter_error_logs` ফাংশনটিকে এমনভাবে পরিবর্তন করুন যেন এটি শুধু 'ERROR' নয়, বরং আপনি যা বলে দেবেন (যেমন: 'WARNING' বা 'INFO') সেই ধরনের লগ ফিল্টার করতে পারে।\n৩) এমন একটি নতুন ফাংশন তৈরি করুন যা লগ থেকে ইউজারের নাম (যেমন: 'admin', 'guest') বের করে একটি লিস্ট হিসেবে রিটার্ন করে।",
        code: `# Hint for dynamic filter:\ndef filter_logs_by_type(logs, log_type):\n    # ... your code here\n    if line.startswith(log_type):\n        ...\n\n# Hint for extracting usernames:\n# You might need to use .split() method`
      }
    ]
  },
  {
    id: "step-9",
    title: "প্রজেক্ট: Simple Login System",
    duration: "অনুশীলন",
    icon: KeyRound,
    description: "একটি সিম্পল লগইন সিস্টেমের লজিক তৈরি করা, যেখানে ব্যবহারকারীকে সীমিত সংখ্যকবার চেষ্টা করার সুযোগ দেওয়া হয়। এটি authentication-এর প্রাথমিক ধারণা দেয়।",
    tasks: [
      {
        title: "Simple Login System-এর কোড",
        description: "এই কোডটিতে একটি নির্দিষ্ট ইউজারনেম ও পাসওয়ার্ড হার্ডকোড করা আছে। ব্যবহারকারীকে তিনবার সঠিক ইনপুট দেওয়ার সুযোগ দেওয়া হবে। তিনবার ভুল করলে, সিস্টেমটি লক হয়ে যাবে।",
        code: `def login_system():
    correct_user = "admin"
    correct_pass = "pass1234"
    attempts = 0

    print("=== Simple Login System ===")
    while attempts < 3:
        username = input("Username: ")
        password = input("Password: ")

        if username == correct_user and password == correct_pass:
            print("\\nLogin successful! Welcome, admin.")
            return # ফাংশন এবং লুপ থেকে বের হয়ে যায়

        else:
            attempts += 1
            remaining = 3 - attempts
            if remaining > 0:
                print(f"Wrong username or password. You have {remaining} attempts left.\\n")
            
    print("Too many attempts. Account locked.")

# main part
login_system()`
      },
      {
        title: "এই প্রজেক্টে নতুন কী শিখলেন?",
        description: "১) **`while` লুপ দিয়ে অবস্থা বা স্টেট ম্যানেজ করা:** `attempts` ভেরিয়েবল দিয়ে ট্র্যাক করা হচ্ছে কতবার ভুল ইনপুট দেওয়া হলো। এটি একটি অবস্থার উপর ভিত্তি করে লুপ চালানোর দারুণ উদাহরণ।\n২) **লুপ থেকে শর্তসাপেক্ষে বের হওয়া:** সঠিক ইনপুট দিলে `return` ব্যবহার করে ফাংশন এবং লুপ দুটো থেকেই একসাথে বের হয়ে আসা হচ্ছে। আবার, তিনবার চেষ্টা শেষ হলে লুপটি স্বাভাবিকভাবেই বন্ধ হয়ে যায়।\n৩) **Authentication-এর প্রাথমিক ধারণা:** একটি সিস্টেমে প্রবেশাধিকার নিয়ন্ত্রণের জন্য ইউজারনেম ও পাসওয়ার্ড মেলানোর যে প্রক্রিয়া, তার একটি বেসিক মডেল এটি।"
      },
      {
        title: "আপনার জন্য চ্যালেঞ্জ",
        description: "১) কোডটি রান করে একবার সঠিক ইনপুট দিয়ে এবং কয়েকবার ভুল ইনপুট দিয়ে দেখুন।\n২) সিস্টেমটি এমনভাবে পরিবর্তন করুন যেন একটির বেশি ইউজার (যেমন: 'admin' এবং 'user') লগইন করতে পারে।",
        code: `# একাধিক ইউজারের জন্য হিন্ট:\nusers = {\n    "admin": "admin_pass",\n    "user1": "user_pass123"\n}\n\n# ... লুপের ভেতরে ...\nif username in users and users[username] == password:\n    print(f"Welcome, {username}!")\n    return`
      }
    ]
  },
  {
    id: "step-10",
    title: "প্রজেক্ট: ফাইল থেকে লগ ফিল্টার (File I/O)",
    duration: "অনুশীলন",
    icon: FileText,
    description: "আগের লগ ফিল্টার টুলটিকে এখন আমরা আরও এক ধাপ এগিয়ে নিয়ে যাব। হার্ডকোড করা লিস্টের বদলে, এবার আমরা একটি আসল টেক্সট ফাইল (`log.txt`) থেকে ডেটা পড়া এবং সেখান থেকে error খুঁজে বের করা শিখব। এটি ফাইল হ্যান্ডলিং-এর একটি কোর কনসেপ্ট।",
    tasks: [
      {
        title: "ধাপ ১: log.txt ফাইল তৈরি করুন",
        description: "আপনার পাইথন কোড যেখানে আছে, সেই একই ফোল্ডারে `log.txt` নামে একটি নতুন ফাইল তৈরি করুন এবং নিচের লাইনগুলো সেখানে পেস্ট করুন।",
        code: `INFO: User 'admin' logged in successfully.
WARNING: Failed login attempt for user 'guest'.
ERROR: Database connection failed.
INFO: System backup completed.
ERROR: User 'root' not found.
INFO: Service started on port 8080.
ERROR: File not found: /var/www/index.html`
      },
      {
        title: "ধাপ ২: ফাইল পড়ার জন্য পাইথন কোড",
        description: "এই কোডটি `log.txt` ফাইলটি খুলবে, এর প্রতিটি লাইন পড়বে এবং শুধুমাত্র 'ERROR' যুক্ত লাইনগুলো প্রিন্ট করবে।",
        code: `def filter_logs_from_file(file_path, keyword):
    try:
        with open(file_path, 'r') as f:
            lines = f.readlines()
        
        filtered_logs = []
        for line in lines:
            if keyword in line:
                filtered_logs.append(line.strip())
        
        return filtered_logs
    except FileNotFoundError:
        return ["Error: Log file not found at the specified path."]


# main part
print("=== Log File Analyzer ===")
error_lines = filter_logs_from_file('log.txt', 'ERROR')

print("\\n--- Found Error Logs ---")
if error_lines and "Error:" not in error_lines[0]:
    for line in error_lines:
        print(line)
elif error_lines:
    print(error_lines[0])
else:
    print("No lines with 'ERROR' found.")`
      },
      {
        title: "এই প্রজেক্টে নতুন কী শিখলেন?",
        description: "১) **`with open('log.txt', 'r') as f:`:** এটি ফাইল খোলার একটি নিরাপদ উপায়। কাজ শেষ হলে ফাইলটি স্বয়ংক্রিয়ভাবে বন্ধ হয়ে যায়। 'r' মানে 'read mode'।\n২) **`f.readlines()`:** এই মেথডটি ফাইলের সব লাইন পড়ে একটি লিস্ট হিসেবে রিটার্ন করে।\n৩) **`.strip()`:** ফাইল থেকে লাইন পড়ার সময় শেষে একটি অদৃশ্য নিউলাইন ক্যারেক্টার (`\\n`) থেকে যায়। `.strip()` ব্যবহার করে সেই অপ্রয়োজনীয় স্পেস বা নিউলাইন বাদ দেওয়া হয়।\n৪) **`try...except FileNotFoundError`:** যদি `log.txt` ফাইলটি খুঁজে না পাওয়া যায়, তাহলে প্রোগ্রামটি ক্র্যাশ না করে একটি সুন্দর error মেসেজ দেখাবে। এটি ভালো error handling-এর একটি উদাহরণ।"
      },
      {
        title: "আপনার জন্য চ্যালেঞ্জ",
        description: "আপনি কি কোডটিকে এমনভাবে পরিবর্তন করতে পারেন যাতে এটি পাওয়া error-গুলো প্রিন্ট না করে `error_logs.txt` নামে একটি নতুন ফাইলে লিখে রাখে?",
        code: `# Hint for writing to a file:\ndef write_logs_to_file(file_path, logs):\n    with open(file_path, 'w') as f:\n        for log in logs:\n            f.write(log + '\\n')\n\n# ... call this function after filtering ...`
      }
    ]
  },
  {
    id: "step-11",
    title: "প্রজেক্ট: ফাইল থেকে এরর লগ এক্সপোর্ট করা",
    duration: "অনুশীলন",
    icon: FileText,
    description: "আগের প্রজেক্টে আমরা ফাইল থেকে ডেটা পড়া শিখেছি। এখন আমরা শিখব কিভাবে প্রসেস করা ডেটা একটি নতুন ফাইলে সেভ বা এক্সপোর্ট করতে হয়। এটি রিপোর্ট জেনারেট করার একটি প্রাথমিক ধাপ।",
    tasks: [
      {
        title: "ধাপ ১: log.txt ফাইলটি নিশ্চিত করুন",
        description: "এই প্রজেক্টের জন্যেও আপনার `log.txt` ফাইলটি লাগবে। যদি এটি না থাকে, তবে আগের ধাপ থেকে ফাইলটি তৈরি করে নিন।"
      },
      {
        title: "ধাপ ২: এরর খুঁজে নতুন ফাইলে লেখার কোড",
        description: "এই কোডটি `log.txt` থেকে 'ERROR' যুক্ত লাইনগুলো খুঁজে বের করে `error_logs.txt` নামে একটি নতুন ফাইলে সেভ করবে।",
        code: `def filter_and_export_logs(read_path, write_path, keyword):
    try:
        with open(read_path, 'r') as reader:
            lines = reader.readlines()
        
        filtered_logs = []
        for line in lines:
            if keyword in line:
                filtered_logs.append(line)
        
        if filtered_logs:
            with open(write_path, 'w') as writer:
                writer.writelines(filtered_logs)
            return f"{len(filtered_logs)} error(s) found and saved to '{write_path}'."
        else:
            return "No logs with the keyword found."

    except FileNotFoundError:
        return f"Error: The file '{read_path}' was not found."

# main part
print("=== Log Export Tool ===")
result_message = filter_and_export_logs('log.txt', 'error_logs.txt', 'ERROR')
print(result_message)

# প্রোগ্রামটি রান করার পর আপনার ফোল্ডারে error_logs.txt নামে একটি নতুন ফাইল তৈরি হবে।
`
      },
      {
        title: "এই প্রজেক্টে নতুন কী শিখলেন?",
        description: "১) **`open(path, 'w')` দিয়ে ফাইল লেখা:** `'w'` মোড একটি ফাইলকে লেখার জন্য খোলে। যদি ফাইলটি আগে থেকে না থাকে, তবে এটি নতুন করে তৈরি হয়। যদি থাকে, তবে আগের সব কনটেন্ট মুছে নতুন করে লেখা শুরু হয়।\n২) **`writer.writelines(list)`:** এই মেথডটি একটি লিস্টের প্রতিটি আইটেমকে (যা স্ট্রিং হতে হবে) ফাইলে একটার পর একটা লিখে দেয়।\n৩) **রিড-প্রসেস-রাইট সাইকেল:** এটি একটি পূর্ণাঙ্গ ডেটা প্রসেসিং পাইপলাইন। আপনি একটি সোর্স থেকে ডেটা পড়ছেন, সেটিকে প্রসেস (ফিল্টার) করছেন, এবং ফলাফল একটি নতুন ডেস্টিনেশনে (ফাইল) লিখছেন। এটি প্রায় সব ধরনের ডেটা-চালিত অ্যাপ্লিকেশনের ভিত্তি।"
      },
      {
        title: "আপনার জন্য চ্যালেঞ্জ",
        description: "১) কোডটি রান করে দেখুন `error_logs.txt` ফাইলটি তৈরি হয় কি না এবং তাতে সঠিক কনটেন্ট আছে কি না।\n২) কোডটি এমনভাবে পরিবর্তন করুন যেন এটি 'ERROR' এর পাশাপাশি 'WARNING' গুলোও `warning_logs.txt` নামে আরেকটি ফাইলে সেভ করে। আপনাকে ফাংশনটি দুইবার কল করতে হবে।\n৩) আরও অ্যাডভান্সড: ফাংশনটিকে এমনভাবে মডিফাই করুন যেন এটি আগের কনটেন্ট মুছে না ফেলে নতুন কনটেন্ট যোগ করে। (Hint: `'w'` এর বদলে `'a'` বা 'append' মোড ব্যবহার করতে হবে)।",
        code: `# Hint for append mode:\nwith open(write_path, 'a') as writer:\n    # ...`
      }
    ]
  }
];
