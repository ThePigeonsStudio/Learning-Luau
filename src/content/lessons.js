"use strict";
const lessons = [
    {
        id: 1, title: "Meet Luau", subtitle: "Your first steps with code", objectives: ["Describe what a program does", "Recognise Luau and Roblox Studio", "Use print() and comments"],
        explanation: ["A program is a set of instructions a computer follows. Programmers write those instructions in a programming language.", "Luau (say ‘loo-ow’) is the language used for scripting in Roblox. Roblox Studio is the app where you build Roblox experiences and run Luau scripts.", "The print() function sends text to the Output window in Studio. Text goes inside quotation marks. A comment starts with two hyphens (--) and is ignored when the script runs."],
        example: 'print("Hello, world!")\n-- This is a comment',
        activities: [
            { id: "l1-a1", kind: "choice", prompt: "What does this line do?", code: 'print("Welcome!")', options: ["Shows Welcome! in the Output window", "Creates a new Roblox part", "Adds a comment"], answer: "Shows Welcome! in the Output window", hint: "Think about the print function's name and where its text appears.", explanation: "print() displays the value you give it in the Output window. It does not create an object in the game.", noteTopic: "print()" },
            { id: "l1-a2", kind: "choice", prompt: "What appears in the Output window?", code: 'print("Ready")\nprint("Set")', options: ["Ready, then Set on the next line", "Ready Set on one line", "Nothing"], answer: "Ready, then Set on the next line", hint: "There are two separate print calls.", explanation: "Each print() call writes its value on a new line, so Ready appears first and Set second.", noteTopic: "Predicting output" },
            { id: "l1-a3", kind: "code", prompt: "Write one line that prints the words Hello, builder!", answer: 'print("Hello, builder!")', acceptable: ['print("Hello, builder!")', "print('Hello, builder!')"], hint: "Use print(), then put the words inside matching quotation marks and parentheses.", explanation: "A print call needs parentheses around its value. Quotation marks show that the words are text (a string).", noteTopic: "Basic syntax" },
            { id: "l1-a4", kind: "text", prompt: "In your own words, what is a comment for?", answer: "comment", acceptable: ["comment", "ignored", "explain", "note"], hint: "A comment is a message for people reading the code.", explanation: "Comments help people understand code. Luau ignores text after -- on that line when it runs.", noteTopic: "Comments" }
        ],
        check: [
            { id: "l1-q1", kind: "choice", prompt: "Which line is a comment?", options: ["-- Say hello", "print(hello)", "local --"], answer: "-- Say hello", hint: "Look for the two hyphens at the start.", explanation: "Two hyphens start a comment. Luau does not run the comment as an instruction.", noteTopic: "Comments" },
            { id: "l1-q2", kind: "code", prompt: "Complete the code so it prints Luau is fun!", answer: 'print("Luau is fun!")', acceptable: ['print("Luau is fun!")', "print('Luau is fun!')"], hint: "The words need quotation marks inside print(...).", explanation: "The quotation marks make the message a string, and print() displays it.", noteTopic: "Basic syntax" }
        ]
    },
    {
        id: 2, title: "Variables & values", subtitle: "Give information a name", objectives: ["Create a local variable", "Recognise strings, numbers, booleans and nil", "Read and update variable values"],
        explanation: ["A variable is a named place to keep a value so you can use it later. In Luau, start with local to make a local variable.", "Text in quotes is a string. Numbers can be used in maths. A boolean is true or false. nil means there is no value.", "Choose clear names such as playerName or coins. Luau names are case-sensitive: coins and Coins are different. Use local for values that belong in a limited part of your script."],
        example: 'local playerName = "Alex"\nlocal coins = 100\nlocal isPlaying = true\n\nprint(playerName)\nprint(coins)\nprint(isPlaying)',
        activities: [
            { id: "l2-a1", kind: "choice", prompt: "What kind of value is stored in playerName?", code: 'local playerName = "Alex"', options: ["String", "Number", "Boolean"], answer: "String", hint: "Quotation marks are a useful clue.", explanation: "Alex is text inside quotation marks, which makes it a string.", noteTopic: "Data types" },
            { id: "l2-a2", kind: "choice", prompt: "What does this code print?", code: 'local coins = 12\ncoins = coins + 3\nprint(coins)', options: ["12", "15", "coins"], answer: "15", hint: "The second line updates coins before it is printed.", explanation: "coins starts at 12, then 3 is added. The updated value, 15, is printed.", noteTopic: "Changing values" },
            { id: "l2-a3", kind: "code", prompt: "Create a local variable named score with the number 25.", answer: "local score = 25", acceptable: ["local score = 25"], hint: "Start with local, then the name, an equals sign, and the number.", explanation: "local score = 25 declares a local variable called score and stores the number 25 in it.", noteTopic: "Declaring variables" },
            { id: "l2-a4", kind: "text", prompt: "What does true or false tell you about a value?", answer: "boolean", acceptable: ["boolean", "yes or no", "true or false"], hint: "This data type has a name that starts with ‘boo’.", explanation: "A boolean is a true-or-false value. It is useful for states such as whether a player is playing.", noteTopic: "Data types" }
        ],
        check: [
            { id: "l2-q1", kind: "choice", prompt: "Which value is a boolean?", options: ["false", '"false"', "0"], answer: "false", hint: "A boolean is written without quotation marks.", explanation: "false without quotes is a boolean. \"false\" is text, and 0 is a number.", noteTopic: "Data types" },
            { id: "l2-q2", kind: "code", prompt: "Write a local variable named greeting containing the text Hi!", answer: 'local greeting = "Hi!"', acceptable: ['local greeting = "Hi!"', "local greeting = 'Hi!'"], hint: "Use local, a clear name, =, and quoted text.", explanation: "The value Hi! is a string, so put it inside matching quotation marks.", noteTopic: "Declaring variables" }
        ]
    }
];
