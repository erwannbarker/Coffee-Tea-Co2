// The course content. In text, `x` shows as code and **x** as bold.
// In a prompt, [[id|Label|rows|hint]] is a blank for the learner to fill in.

const PARTS = [
  ["Goal", "What one thing do I want?", "One test that searches for \"peach\""],
  ["Context", "What does Claude need to see?", "The HTML, the current code, the full error"],
  ["Rules", "What must it do or avoid?", "Java 17, JUnit, no `Thread.sleep`"],
  ["Shape", "What should the reply look like?", "A table first, code after I agree"],
  ["Check", "How will we know it's right?", "The page shows \"1 product\""],
];

const SETUP = [
  "The shop is open at `http://localhost:3000`, and I've bought something by hand",
  "`java -version` shows 17 or later",
  "`mvn -version` shows a version number",
  "Google Chrome is installed",
  "I have an editor ready, such as IntelliJ IDEA or Eclipse",
  "I've checked my employer's rules on AI tools. I won't paste in passwords, customer data or internal addresses",
];

const STEPS = [
  {
    title: "Set the scene", test: "Planning", prompt: "Let Claude ask you questions",
    intro: "Start with a conversation, not code. Asking Claude to question you shows you what it needs to know.",
    weak: "Help me learn Selenium.",
    prompts: [{ text: `I'm learning browser UI test automation and I'd like you to be my patient tutor.

What I'll use: Java, Maven, Selenium WebDriver and JUnit.
What I'll test: a demo coffee and tea shop running on my computer at http://localhost:3000. It has a shop page with search, filters and sorting, product pages, a basket, sign-up, login, checkout, subscriptions and an account page.

I'll be asking for one small piece at a time. Keep each reply short, and explain any new Java or Selenium term in one sentence the first time you use it.

Don't write any code yet. First ask me up to five questions that would change how you teach me. Then suggest which three things on this site to test first, and why.` }],
    checks: ["It asked questions and held back from writing code", "Its three suggestions protect something a customer would care about"],
    turn: "Disagree with one suggestion and say why. You're the tester, and Claude is the assistant.",
  },
  {
    title: "Build the project", test: "Maven and a first test", prompt: "Give exact rules",
    intro: "Exact rules give you a project that matches your workplace, rather than whatever Claude picks.",
    weak: "Create a Selenium project.",
    prompts: [{ text: `Goal: create the smallest Maven project that runs one Selenium test.

Rules:
- Put it in a folder called ui-tests, with a .gitignore that leaves out the target folder
- Java 17, JUnit Jupiter 6.1.3, selenium-java 4.55.0, maven-surefire-plugin 3.6.0
- Use Chrome, and let Selenium find the driver itself. Don't add WebDriverManager.
- Open a new browser before each test and always close it afterwards, even if the test fails
- Set the window to 1280 x 900
- Keep the base URL http://localhost:3000 in one place

The test: open the home page and check the browser title is exactly "Coffee & Tea Co2".

Shape: show the folder structure first, then each file in full with its path. Finish with the command to run it and what I should see if it passes.` }],
    checks: ["Every rule shows up in the code", "I ran `mvn test` inside `ui-tests` and saw `BUILD SUCCESS`"],
    tip: "Make the `ui-tests` folder next to `src` and `tutorial`. If your team uses TestNG or older versions, change the rules to match. JUnit 6 needs Java 17 or later.",
    turn: "Change the expected title to something wrong and run it again. A test you've never seen fail hasn't proved anything.",
  },
  {
    title: "Understand the code", test: "Reading Java tests", prompt: "Ask to be taught, not told",
    intro: "Claude teaches better when you ask it to test you than when you ask it to explain.",
    weak: "Explain this code.",
    prompts: [{ text: `I want to understand the test class you just wrote well enough to write it myself.

1. Walk me through what happens, in order, when I run mvn test. Use at most eight short steps.
2. Then ask me three questions about the code, one at a time. Wait for my answer each time.
3. If I'm wrong, give me a hint before you give me the answer.

Include one question about what would go wrong if the browser wasn't closed after each test.` }],
    checks: ["It waited for my answers", "I can say what each line of the test does"],
    tip: "If Claude answers its own question, tell it: \"Stop, let me try first.\" Correcting Claude is normal and works well.",
    turn: "Put the chat out of sight, open an empty file and write the test from memory. Then compare the two.",
  },
  {
    title: "Search for a product", test: "Locators", prompt: "Paste the real HTML", exercise: "locators",
    intro: "A locator is how Selenium finds something on the page. Claude can't see the page, so without the HTML it invents locators that look right and find nothing.",
    tip: "To copy real HTML, right-click the search box in Chrome and choose **Inspect**. Then right-click the highlighted line and choose **Copy**, then **Copy outerHTML**.",
    weak: "Write a test for the search box.",
    prompts: [{ text: `Goal: add one test for the search on http://localhost:3000/shop.

Here is the real HTML, copied from the browser:

Search box:
[[search|Search box HTML|4|Copy it from the shop page. It starts with <input]]

Result count:
[[count|Product count HTML|3|The line that says "12 products". It starts with <p]]

The test: search for "peach", then check the count says "1 product" and the product shown is Yirga Bloom.

Rules:
- The id and the mui- classes are generated and can change, so don't use them in locators
- Use WebDriverWait, never Thread.sleep

Shape: before the code, give me a table of each locator you chose, why you chose it, and what could break it.

I haven't given you the HTML for the product name. Tell me exactly what to copy instead of guessing.` }],
    checks: ["It asked for the missing HTML instead of guessing", "I tried each locator in Chrome (Ctrl+F in the Elements panel) and it matched only what I wanted", "The test passes"],
    turn: "Search for \"honey\" by hand and look at the count. Then add a test for it without asking Claude.",
  },
  {
    title: "Break it on purpose", test: "Reading errors, waits", prompt: "Write a useful bug report", exercise: "prompts",
    intro: "Most of the job is working out why a test failed. Practise on a failure you caused, so you already know the answer. In your search test, change the word `status` in the locator to `stats` and run it.",
    weak: "It doesn't work, fix it.",
    prompts: [{ text: `A test is failing and I want to learn how to diagnose it, so don't fix it yet.

What I ran: mvn test
What I expected: the search test passes
What happened: [[happened|What happened|2|One sentence, in your own words]]

The error, copied in full:
[[error|The error|6|From its first line to the end of the stack trace]]

The test code:
[[code|The test code|6|The whole test method]]

What I've already checked: [[checked|What you've checked|2|For example, the page opens and I can see the count]]

First, show me which line of the error matters most and what it means. Then give me the two most likely causes, and one quick check that would tell them apart.` }],
    checks: ["It explained before fixing anything", "Its quick check pointed to the misspelt locator", "I've changed `stats` back to `status` and the test passes"],
    tip: "**A real one to look out for:** the shop page can show a loading spinner before the search box and product count appear. A test that looks for them straight away can fail even though the site is fine. The cure is to wait for the element, not to add a pause.",
    turn: "Ask Claude: \"When would a fixed three-second pause fail here, and when would it waste time?\"",
  },
  {
    title: "Test the delivery charge", test: "Boundary values", prompt: "Agree the cases before the code",
    intro: "Bugs like to hide at the edges of rules. Agree the cases first, because a wrong case is much easier to spot in a table than in Java.",
    weak: "Test the basket.",
    prompts: [{ text: `Goal: test the delivery charge in the basket.

The rule: delivery costs £3.50 when coffee and tea in the basket come to less than £30. It's free from £30 upwards.

Prices: First Light 250 g is £9.50. Night Shift 250 g is £10.00.

Don't write code yet. Give me a table of the fewest cases that would catch a mistake in this rule. Columns: products and quantities, subtotal, delivery, total, and what mistake this case would catch. Include one case that lands on exactly £30.

Wait for me to approve the table.` },
    { label: "When you're happy with the table, send this", text: `Approved. Write these as one parameterised JUnit test.

Here is the HTML for the totals box:
[[totals|Totals box HTML|5|Add something to the basket, then copy the box with Subtotal, Delivery and Total]]

Write the expected amounts in the test as plain values. Don't calculate them in the code.` }],
    checks: ["I did the sums myself: 3 First Light is £28.50 + £3.50 = £32.00", "3 Night Shift is exactly £30.00 with free delivery", "The expected amounts are plain values in the code"],
    turn: "Ask Claude why the expected amounts shouldn't be calculated. Then explain it in your own words in the notes below.",
  },
  {
    title: "Tidy up", test: "Page objects", prompt: "Limit what may change",
    intro: "A page object keeps one page's locators and actions in one class, so a change to the site means one fix. When you ask for a tidy-up, say what must stay the same.",
    weak: "Clean up my code.",
    prompts: [{ text: `Goal: move the locators for the shop page and the basket into two page objects, ShopPage and BasketPage.

Must not change: what each test checks, the test names, and the expected values.

Rules:
- Page objects have methods named after what a customer does, such as searchFor("peach")
- No assertions inside page objects
- No base classes or helpers I haven't asked for

Here are my current files:
[[files|Your current test files|8|Paste each file, with its name above it]]

Shape: list what you'll move and where before showing any code. Then show only the files that change, in full.` }],
    checks: ["The tests give the same results before and after", "I removed anything extra that I didn't ask for"],
    turn: "Write the page object for the product page yourself. Then ask Claude to review it rather than write it.",
  },
  {
    title: "Buy something", test: "End-to-end journeys", prompt: "Explain how the site behaves",
    intro: "This is the longest test so far, and it depends on facts Claude can't know. The prompt explains how the site behaves. You supply the journey and the pass conditions.",
    weak: "Write an end-to-end test.",
    prompts: [{ text: `Goal: one end-to-end test where a new customer buys three bags of First Light coffee, 250 g.

How this site behaves:
- Accounts are saved in the browser. Selenium starts with a clean browser, so no accounts exist and the test has to create one.
- Usernames are 3 to 20 letters, numbers, hyphens or underscores. Passwords need at least 8 characters.
- Going to checkout while logged out sends you to the login page. After signing up from there, you come back to checkout.
- Checkout needs a full name, address, town or city, and postcode. No payment is taken.

Steps a customer takes:
[[steps|The steps a customer takes|7|Walk through it by hand, then write one step per line]]

The test passes only if:
[[passes|The test passes only if|4|At least two checks, such as the page heading and the total]]

Rules: reuse my existing page objects, and use made-up customer details.

Before you write anything, tell me which HTML you still need from me.` }],
    checks: ["Read aloud, the test matches the steps I wrote", "It checks that the total is £32.00", "The basket is empty after the order"],
    turn: "Write the prompt for the unhappy version: a customer who leaves every address field blank.",
  },
  {
    title: "Doubt your tests", test: "Tests that can really fail", prompt: "Ask for criticism", exercise: "review",
    intro: "Claude is often too kind about work it helped to write. Ask for criticism, and ask for evidence.",
    weak: "Are my tests good?",
    prompts: [{ text: `Review these tests as a strict senior tester who didn't write them. Don't praise anything.

[[tests|Your test classes|8|Paste them all, with file names]]

For each problem, give me: the line, a bug in the shop that would slip past because of it, and the smallest fix. Put the most serious first, and stop at five.

Then suggest three small changes I could make to a test's expected values that should make it fail. I'll try them to prove the tests work.` }],
    checks: ["For each point, I decided whether the bug could really happen", "I made the three changes, and each one made a test fail", "I put the expected values back"],
    tip: "Any test that still passes after you change its expected value isn't testing what you think it is.",
    turn: "Pick one criticism you disagree with and ask Claude to defend it.",
  },
  {
    title: "Go solo", test: "Subscriptions", prompt: "Write and improve your own prompt",
    intro: "Write this prompt yourself. Test the subscriptions page: choose the Duo package, coffee and tea, every four weeks, then check the summary and add it to the basket.",
    prompts: [{ label: "First, ask Claude to find the gaps in your prompt", text: `Below is a prompt I've written. Don't carry it out.

Tell me what you'd have to guess if I sent it as it is, most important first. Then ask me questions to fill the gaps. Don't rewrite it for me.

---

Goal: [[goal|Goal|2|What one thing do you want?]]

Context:
[[context|Context|5|What does Claude need to see or know?]]

Rules:
[[rules|Rules|4|What must it do or avoid?]]

Shape: [[shape|Shape|2|What should the reply look like?]]

Check: [[check|Check|2|How will you know it's right?]]` },
    { label: "Then improve it above, and send it in a new chat", text: `Goal: [[goal]]

Context:
[[context]]

Rules:
[[rules]]

Shape: [[shape]]

Check: [[check]]` }],
    checks: ["The summary reads \"Duo, £17.00 every 4 weeks\"", "A new chat got it right without any history"],
    tip: "**Going further:** cancelling a subscription opens a box with a second button that has the same words, \"Cancel subscription\". Work out how to tell Selenium which one you mean.",
    turn: "Look back at your prompt from step 1. What would you change now?",
  },
];

const KEEP = [
  ["Claude might be guessing", "List anything you assumed. What do you need from me to be sure?"],
  ["The reply is too long", "Give me only the lines that change, and one sentence on why."],
  ["You don't understand", "Explain it with the coffee shop as the example, then ask me a question to check I've got it."],
  ["You want to learn, not copy", "Give me a hint, not the answer."],
  ["A fix looks suspicious", "Does this fix the cause, or only make the test pass?"],
  ["You're going in circles", "Summarise what we've tried and what each attempt ruled out."],
];

const FACTS = [
  ["Search", "\"peach\" finds 1 product, \"honey\" finds 2, \"zzz\" says \"Nothing matches. Try a different search.\""],
  ["Filters", "12 products in total: 6 coffees and 6 teas"],
  ["Sort by lowest price", "Mint Condition comes first"],
  ["Sort dropdown", "It's a styled `div`, so Selenium's `Select` class won't work on it"],
  ["Delivery", "3 First Light: £28.50 + £3.50 = £32.00. 3 Night Shift: £30.00, free delivery"],
  ["Quantity", "The most you can have of one item is 20"],
  ["Wrong password", "\"That username and password don't match.\""],
  ["Subscriptions", "\"Coffee and tea\" isn't offered on Solo, because it's a single bag"],
  ["\"In your basket\" message", "Disappears after about five seconds"],
];

const BUGS = [
  ["How fussy is checkout about the address?", "Checkout accepts any text as a postcode, even \"banana\"."],
  ["What happens if you add 15 of something, twice?", "The basket stops at 20, but the message still says the product was added. The customer isn't told that ten bags are missing."],
];

window.COURSE = { PARTS, SETUP, STEPS, KEEP, FACTS, BUGS };
