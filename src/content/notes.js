"use strict";
const notes = [
    { lesson: 1, topic: "Programming", body: "Programming means writing instructions that a computer can follow. A script is a set of those instructions." },
    { lesson: 1, topic: "Luau & Roblox Studio", body: "Luau is Roblox's scripting language. Roblox Studio is the editor used to build, test and publish Roblox experiences. The first lessons use core Luau ideas before introducing Roblox objects." },
    { lesson: 1, topic: "print()", body: "print() writes a value to Studio's Output window. It is useful for seeing what a script is doing.", code: 'print("Hello, world!")', common: "Text values need matching quotation marks. print(Hello) tries to use a variable named Hello." },
    { lesson: 1, topic: "Comments", body: "A comment is a note for people reading code. Luau ignores the rest of a line after --.", code: "-- Show a welcome message\nprint(\"Welcome!\")" },
    { lesson: 1, topic: "Basic syntax", body: "Function calls use parentheses. Put text inside matching single or double quotes. Small punctuation marks matter: a missing quote or parenthesis can stop code from running.", code: 'print("Ready")' },
    { lesson: 1, topic: "Predicting output", body: "Read each instruction from top to bottom. Each print() call writes its value on a separate line.", code: 'print("First")\nprint("Second")' },
    { lesson: 2, topic: "Declaring variables", body: "A variable stores a value under a name. Use local when declaring a variable for a limited part of your script.", code: 'local coins = 100', common: "Writing coins = 100 without local changes or creates a global name. Prefer local variables for ordinary script data; they are easier to keep organised." },
    { lesson: 2, topic: "Data types", body: "Strings hold text, numbers hold numeric values, booleans are true or false, and nil represents no value. Quotes make text: \"true\" is a string, while true is a boolean.", code: 'local name = "Alex"\nlocal coins = 100\nlocal isPlaying = true\nlocal target = nil' },
    { lesson: 2, topic: "Changing values", body: "Use = to assign a value. A variable can be updated later. The right side is worked out first, then stored in the variable.", code: 'local coins = 12\ncoins = coins + 3\nprint(coins) -- 15' },
    { lesson: 2, topic: "Naming variables", body: "Choose names that explain what the value means, such as playerName or totalCoins. Names are case-sensitive, so score and Score are different." }
];
